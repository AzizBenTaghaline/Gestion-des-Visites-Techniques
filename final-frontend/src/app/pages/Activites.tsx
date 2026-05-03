import { useState } from "react";
import {
  Activity as ActivityIcon,
  CheckCircle,
  Clock,
  Circle,
  User,
  Calendar,
  RefreshCw,
  Loader2,
  Edit2,
  Plus,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { mockVisites, mockActivites } from "../data/mockData";
import { useApp } from "../context/AppContext";
import {
  visitesApi,
  activitesApi,
  VisiteResponse,
  ActiviteResponse,
} from "../api/apiService";
import {
  useApiData,
  mapStatutVisite,
  mapStatutActivite,
  reverseMapStatutActivite,
} from "../api/useApiData";

interface ActivityFormData {
  titre: string;
  description: string;
  heureDebut: string;
  heureFin: string;
  intervenant: string;
  statut: string;
}

export default function Activites() {
  const { useApi, userInfo, role } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'edit' | 'create'>('edit');
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ActivityFormData>({
    titre: "",
    description: "",
    heureDebut: "",
    heureFin: "",
    intervenant: "",
    statut: "à venir",
  });

  // Vérifier si l'utilisateur peut modifier (admin ou encadrant)
  const canEdit = role === 'admin' || role === 'encadrant';

  const { data: apiVisites, loading: loadingVisites } = useApiData(
    visitesApi.getAll,
    [] as VisiteResponse[],
  );
  const visites = useApi
    ? apiVisites.map((v) => ({
        id: String(v.id),
        entreprise: v.entrepriseNom,
        date: v.date,
        statut: mapStatutVisite(v.statut),
      }))
    : mockVisites.map((v) => ({
        id: v.id,
        entreprise: v.entreprise,
        date: v.date,
        statut: v.statut,
      }));

  const [selectedVisiteId, setSelectedVisiteId] = useState<string>("");
  const effectiveId = selectedVisiteId || (visites[0]?.id ?? "");

  const {
    data: apiActivites,
    loading: loadingActs,
    refetch,
  } = useApiData(
    () => activitesApi.getByVisite(Number(effectiveId)),
    [] as ActiviteResponse[],
    [effectiveId],
  );

  const activites = useApi
    ? apiActivites.map((a) => ({
        id: String(a.id),
        visiteId: String(a.visiteId),
        titre: a.titre,
        description: a.description,
        heureDebut: a.heureDebut,
        heureFin: a.heureFin,
        intervenant: a.intervenant,
        statut: mapStatutActivite(a.statut) as
          | "à venir"
          | "en cours"
          | "terminée",
      }))
    : mockActivites.filter((a) => a.visiteId === effectiveId);

  const selectedVisite = visites.find((v) => v.id === effectiveId);
  const total = activites.length;
  const done = activites.filter((a) => a.statut === "terminée").length;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  const getIcon = (statut: string) => {
    if (statut === "terminée")
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (statut === "en cours")
      return <Clock className="w-5 h-5 text-amber-600" />;
    return <Circle className="w-5 h-5 text-slate-400" />;
  };
  const getColor = (statut: string) => {
    if (statut === "terminée") return "bg-green-100 text-green-800";
    if (statut === "en cours") return "bg-amber-100 text-amber-800";
    return "bg-slate-100 text-slate-600";
  };

  const handleOpenModal = (activity: any) => {
    setModalMode('edit');
    setSelectedActivity(activity);
    setFormData({
      titre: activity.titre,
      description: activity.description,
      heureDebut: activity.heureDebut,
      heureFin: activity.heureFin,
      intervenant: activity.intervenant,
      statut: activity.statut,
    });
    setIsModalOpen(true);
  };

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setSelectedActivity(null);
    setFormData({
      titre: "",
      description: "",
      heureDebut: "",
      heureFin: "",
      intervenant: "",
      statut: "à venir",
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalMode('edit');
    setSelectedActivity(null);
    setFormData({
      titre: "",
      description: "",
      heureDebut: "",
      heureFin: "",
      intervenant: "",
      statut: "à venir",
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (modalMode === 'create') {
        // Créer une nouvelle activité
        const createData = {
          visiteId: Number(effectiveId),
          titre: formData.titre,
          description: formData.description,
          heureDebut: formData.heureDebut,
          heureFin: formData.heureFin,
          intervenant: formData.intervenant,
          statut: reverseMapStatutActivite(formData.statut),
        };
        await activitesApi.create(createData);
      } else {
        // Modifier une activité existante
        if (!selectedActivity) return;
        const updateData = {
          visiteId: Number(selectedActivity.visiteId),
          titre: formData.titre,
          description: formData.description,
          heureDebut: formData.heureDebut,
          heureFin: formData.heureFin,
          intervenant: formData.intervenant,
          statut: reverseMapStatutActivite(formData.statut),
        };
        await activitesApi.update(Number(selectedActivity.id), updateData);
      }

      await refetch();
      handleCloseModal();
    } catch (error) {
      console.error("Erreur lors de l'opération:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Activités de la visite
          </h1>
          <p className="text-slate-500 mt-1">
            Suivez le déroulement des activités en temps réel
          </p>
        </div>
        {useApi && (
          <Button
            variant="outline"
            size="sm"
            onClick={refetch}
            disabled={loadingActs}
          >
            <RefreshCw
              className={`w-4 h-4 mr-2 ${loadingActs ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Sélectionner une visite
              </label>
              <Select value={effectiveId} onValueChange={setSelectedVisiteId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choisir une visite" />
                </SelectTrigger>
                <SelectContent>
                  {visites.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.entreprise} — {v.date}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedVisite && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>{selectedVisite.date}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {(loadingVisites || loadingActs) && (
        <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Chargement...</span>
        </div>
      )}

      {!loadingVisites && !loadingActs && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total activités</CardDescription>
                <CardTitle className="text-2xl">{total}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Terminées</CardDescription>
                <CardTitle className="text-2xl text-green-600">
                  {done}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>En cours</CardDescription>
                <CardTitle className="text-2xl text-amber-600">
                  {activites.filter((a) => a.statut === "en cours").length}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Progression</CardDescription>
                <CardTitle className="text-2xl">{progress}%</CardTitle>
              </CardHeader>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <ActivityIcon className="w-5 h-5" />
                    Programme de la visite
                  </CardTitle>
                  <CardDescription>
                    {selectedVisite?.entreprise}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-1">Progression</p>
                    <Progress value={progress} className="w-32" />
                  </div>
                  {canEdit && (
                    <Button
                      size="sm"
                      onClick={handleOpenCreateModal}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {activites.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  Aucune activité pour cette visite
                </div>
              ) : (
                <div className="space-y-4">
                  {activites.map((act, idx) => (
                    <div key={act.id}>
                      <div
                        className={`flex gap-4 p-4 rounded-lg border ${act.statut === "en cours" ? "border-amber-200 bg-amber-50" : act.statut === "terminée" ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}
                      >
                        <div className="flex flex-col items-center gap-2">
                          {getIcon(act.statut)}
                          {idx < activites.length - 1 && (
                            <div className="w-0.5 h-full bg-slate-200 min-h-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-medium text-slate-900">
                                {act.titre}
                              </h4>
                              <p className="text-sm text-slate-600 mt-1">
                                {act.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getColor(act.statut)}>
                                {act.statut}
                              </Badge>
                              {canEdit && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleOpenModal(act)}
                                >
                                  <Edit2 className="w-4 h-4 text-blue-600" />
                                </Button>
                              )}
                            </div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>
                                {act.heureDebut} - {act.heureFin}
                              </span>
                            </div>
                            {act.intervenant && act.intervenant !== "-" && (
                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                <span>{act.intervenant}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {idx < activites.length - 1 && (
                        <Separator className="my-2" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Modal de création/modification d'activité */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {modalMode === 'create' ? 'Ajouter une activité' : 'Modifier l\'activité'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Titre */}
            <div>
              <Label htmlFor="titre">Titre</Label>
              <Input
                id="titre"
                value={formData.titre}
                onChange={(e) =>
                  setFormData({ ...formData, titre: e.target.value })
                }
                placeholder="Ex: Visite de l'atelier"
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Description de l'activité"
              />
            </div>

            {/* Heure de début */}
            <div>
              <Label htmlFor="heureDebut">Heure de début</Label>
              <Input
                id="heureDebut"
                type="time"
                value={formData.heureDebut}
                onChange={(e) =>
                  setFormData({ ...formData, heureDebut: e.target.value })
                }
              />
            </div>

            {/* Heure de fin */}
            <div>
              <Label htmlFor="heureFin">Heure de fin</Label>
              <Input
                id="heureFin"
                type="time"
                value={formData.heureFin}
                onChange={(e) =>
                  setFormData({ ...formData, heureFin: e.target.value })
                }
              />
            </div>

            {/* Intervenant */}
            <div>
              <Label htmlFor="intervenant">Intervenant</Label>
              <Input
                id="intervenant"
                value={formData.intervenant}
                onChange={(e) =>
                  setFormData({ ...formData, intervenant: e.target.value })
                }
                placeholder="Nom de l'intervenant"
              />
            </div>

            {/* Statut */}
            <div>
              <Label htmlFor="statut">Statut</Label>
              <Select value={formData.statut} onValueChange={(value) =>
                setFormData({ ...formData, statut: value })
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="à venir">À venir</SelectItem>
                  <SelectItem value="en cours">En cours</SelectItem>
                  <SelectItem value="terminée">Terminée</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={handleCloseModal}
              disabled={isSubmitting}
            >
              Annuler
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {modalMode === 'create' ? 'Ajout...' : 'Enregistrement...'}
                </>
              ) : (
                modalMode === 'create' ? 'Ajouter' : 'Enregistrer'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
