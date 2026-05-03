import {
  Bus,
  MapPin,
  Users,
  DollarSign,
  Package,
  RefreshCw,
  Loader2,
  Plus,
  X,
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
import { Separator } from "../components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { mockVisites } from "../data/mockData";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useApp } from "../context/AppContext";
import { visitesApi, VisiteResponse } from "../api/apiService";
import { useApiData, mapStatutVisite } from "../api/useApiData";
import { useState } from "react";

interface LogisticsFormData {
  transport: string;
  pointDepart: string;
  nombreParticipants: number;
  materiel: string[];
  coutEstime: number;
}

export default function Logistique() {
  const { useApi } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVisiteId, setSelectedVisiteId] = useState<string | null>(null);
  const [selectedVisite, setSelectedVisite] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LogisticsFormData>({
    transport: "",
    pointDepart: "",
    nombreParticipants: 0,
    materiel: [],
    coutEstime: 0,
  });
  const [newMaterial, setNewMaterial] = useState("");

  const {
    data: apiVisites,
    loading,
    refetch,
  } = useApiData(visitesApi.getAll, [] as VisiteResponse[]);

  const allVisites = useApi
    ? apiVisites.map((v) => ({
      id: String(v.id),
      rawId: v.id,
      entreprise: v.entrepriseNom,
      date: v.date,
      horaire: v.horaire || "",
      lieu: v.lieu || "",
      description: v.description || "",
      statut: mapStatutVisite(v.statut),
      participants: v.nombreParticipants || 0,
      transport: v.transport || "",
      pointDepart: v.pointDepart || "",
      materiel: v.materiel || [],
      coutEstime: v.coutEstime || 0,
      encadrants: [
        ...(v.encadrantNom ? [v.encadrantNom] : []),
        ...(v.etudiantNoms || []),
      ],
      entrepriseId: v.entrepriseId,
    }))
    : mockVisites.map((v) => ({ ...v, participants: v.participants }));

  const handleOpenModal = (visite: any) => {
    setSelectedVisiteId(visite.id);
    setSelectedVisite(visite);
    setFormData({
      transport: visite.transport || "",
      pointDepart: visite.pointDepart || "",
      nombreParticipants: visite.participants || 0,
      materiel: visite.materiel || [],
      coutEstime: visite.coutEstime || 0,
    });
    setNewMaterial("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVisiteId(null);
    setSelectedVisite(null);
    setFormData({
      transport: "",
      pointDepart: "",
      nombreParticipants: 0,
      materiel: [],
      coutEstime: 0,
    });
    setNewMaterial("");
  };

  const handleAddMaterial = () => {
    if (newMaterial.trim()) {
      setFormData({
        ...formData,
        materiel: [...formData.materiel, newMaterial],
      });
      setNewMaterial("");
    }
  };

  const handleRemoveMaterial = (index: number) => {
    setFormData({
      ...formData,
      materiel: formData.materiel.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async () => {
    if (!selectedVisite) return;

    setIsSubmitting(true);
    try {
      const updateData = {
        entrepriseId: selectedVisite.entrepriseId,
        date: selectedVisite.date,
        horaire: selectedVisite.horaire,
        lieu: selectedVisite.lieu,
        description: selectedVisite.description || "",
        transport: formData.transport,
        pointDepart: formData.pointDepart,
        nombreParticipants: formData.nombreParticipants,
        materiel: formData.materiel,
        coutEstime: formData.coutEstime,
      };

      await visitesApi.update(selectedVisite.rawId, updateData);
      await refetch();
      handleCloseModal();
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const upcomingVisites = allVisites.filter(
    (v) => v.statut === "planifiée" && new Date(v.date) > new Date(),
  );
  const totalCosts = upcomingVisites.reduce(
    (sum, v) => sum + (v.coutEstime || 0),
    0,
  );

  const fmtDate = (d: string) => {
    try {
      return format(new Date(d), "d MMMM yyyy", { locale: fr });
    } catch {
      return d;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Gestion logistique
          </h1>
          <p className="text-slate-500 mt-1">
            Suivi du transport, hébergement et matériel pour les visites
          </p>
        </div>
        {useApi && (
          <Button
            variant="outline"
            size="sm"
            onClick={refetch}
            disabled={loading}
          >
            <RefreshCw
              className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Chargement...</span>
        </div>
      )}

      {!loading && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Visites à venir</CardDescription>
                <CardTitle className="text-2xl">
                  {upcomingVisites.length}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Participants total</CardDescription>
                <CardTitle className="text-2xl">
                  {upcomingVisites.reduce((s, v) => s + v.participants, 0)}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Budget estimé</CardDescription>
                <CardTitle className="text-2xl text-blue-600">
                  {totalCosts.toLocaleString("fr-FR")} TND
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          {upcomingVisites.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center text-slate-500">
                Aucune visite planifiée à venir
              </CardContent>
            </Card>
          )}

          {upcomingVisites.map((visite) => (
            <Card key={visite.id} className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-slate-50 border-b">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">
                      {visite.entreprise}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {fmtDate(visite.date)} · {visite.horaire}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">planifiée</Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenModal(visite)}
                    >
                      Modifier
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Bus className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          Transport
                        </p>
                        <p className="text-sm text-slate-600">
                          {visite.transport || "Non défini"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          Point de départ
                        </p>
                        <p className="text-sm text-slate-600">
                          {visite.pointDepart || "Non défini"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          Destination
                        </p>
                        <p className="text-sm text-slate-600">{visite.lieu}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-slate-600" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          Participants
                        </p>
                        <p className="text-sm text-slate-600">
                          {visite.participants} étudiants
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          Coût estimé
                        </p>
                        <p className="text-sm text-emerald-600 font-medium">
                          {visite.coutEstime?.toLocaleString("fr-FR")} TND
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-slate-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-sm text-slate-900 mb-2">
                          Matériel requis
                        </p>
                        {visite.materiel && visite.materiel.length > 0 ? (
                          <ul className="space-y-1">
                            {visite.materiel.map((item, i) => (
                              <li
                                key={i}
                                className="text-sm text-slate-600 flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-500">
                            Aucun matériel spécifié
                          </p>
                        )}
                      </div>
                    </div>
                    {visite.encadrants && visite.encadrants.length > 0 && (
                      <div className="mt-4">
                        <Separator className="mb-4" />
                        <p className="font-medium text-sm text-slate-900 mb-2">
                          Encadrants / Étudiants
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {visite.encadrants.map((enc, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="text-xs"
                            >
                              {enc}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </>
      )}

      {/* Modal de modification de logistique */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Modifier la logistique</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Transport */}
            <div>
              <Label htmlFor="transport" className="mb-2">Transport</Label>
              <Input
                id="transport"
                value={formData.transport}
                onChange={(e) =>
                  setFormData({ ...formData, transport: e.target.value })

                }
                placeholder="Ex: Bus, Voiture, Train"
              />
            </div>

            {/* Point de départ */}
            <div>
              <Label htmlFor="pointDepart" className="mb-2">Point de départ</Label>
              <Input
                id="pointDepart"
                value={formData.pointDepart}
                onChange={(e) =>
                  setFormData({ ...formData, pointDepart: e.target.value })
                }
                placeholder="Ex: École, Bureau"
              />
            </div>

            {/* Nombre de participants */}


            {/* Coût estimé */}
            <div>
              <Label htmlFor="coutEstime">Coût estimé (TND)</Label>
              <Input
                id="coutEstime"
                type="number"
                min="0"
                step="0.01"
                value={formData.coutEstime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    coutEstime: parseFloat(e.target.value) || 0,
                  })
                }
              />
            </div>

            {/* Matériel */}
            <div>
              <Label>Matériel requis</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newMaterial}
                  onChange={(e) => setNewMaterial(e.target.value)}
                  placeholder="Ajouter un article"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddMaterial();
                    }
                  }}
                />
                <Button
                  size="sm"
                  onClick={handleAddMaterial}
                  variant="outline"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              {formData.materiel.length > 0 && (
                <div className="space-y-2">
                  {formData.materiel.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-slate-100 p-2 rounded"
                    >
                      <span className="text-sm">{item}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveMaterial(index)}
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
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
                  Enregistrement...
                </>
              ) : (
                "Enregistrer"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
