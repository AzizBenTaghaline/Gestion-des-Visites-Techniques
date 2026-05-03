import { useState } from "react";
import {
  Calendar as CalendarIcon,
  Plus,
  Edit,
  Trash2,
  MapPin,
  Clock,
  Building2,
  Users,
  RefreshCw,
  Loader2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { mockVisites, mockEntreprises } from "../data/mockData";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useApp } from "../context/AppContext";
import {
  visitesApi,
  entreprisesApi,
  personnesApi,
  VisiteResponse,
  EntrepriseResponse,
  PersonneResponse,
} from "../api/apiService";
import { useApiData, mapStatutVisite } from "../api/useApiData";

type StatutV = "planifiée" | "en cours" | "terminée" | "annulée";
type VisiteDisplay = {
  id: string;
  entrepriseId: string;
  entreprise: string;
  date: string;
  horaire: string;
  lieu: string;
  description: string;
  statut: StatutV;
  encadrantId?: string | null;
  encadrantNom?: string | null;
  etudiantIds?: string[];
  etudiantNoms?: string[];
  participants: number;
  transport: string;
  pointDepart: string;
  materiel: string[];
  coutEstime: number;
};

function toDisplay(v: VisiteResponse): VisiteDisplay {
  return {
    id: String(v.id),
    entrepriseId: String(v.entrepriseId),
    entreprise: v.entrepriseNom,
    date: v.date,
    horaire: v.horaire || "",
    lieu: v.lieu || "",
    description: v.description || "",
    statut: mapStatutVisite(v.statut) as StatutV,
    encadrantId: v.encadrantId != null ? String(v.encadrantId) : null,
    encadrantNom: v.encadrantNom || null,
    etudiantIds: (v.etudiantIds || []).map((id) => String(id)),
    etudiantNoms: v.etudiantNoms || [],
    participants: v.nombreParticipants || 0,
    transport: v.transport || "",
    pointDepart: v.pointDepart || "",
    materiel: v.materiel || [],
    coutEstime: v.coutEstime || 0,
  };
}

export default function Planification() {
  const { useApi, role } = useApp();
  const [selectedVisite, setSelectedVisite] = useState<VisiteDisplay | null>(
    null,
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [actionLoading, setActionLoading] = useState(false);
  const [form, setForm] = useState({
    entrepriseId: "",
    date: "",
    horaire: "",
    lieu: "",
    description: "",
    encadrantId: "",
    etudiantIds: [] as string[],
  });

  const {
    data: apiVisites,
    loading,
    refetch,
  } = useApiData(visitesApi.getAll, [] as VisiteResponse[]);
  const { data: apiEntreprises } = useApiData(
    entreprisesApi.getAll,
    [] as EntrepriseResponse[],
  );
  const { data: encadrants } = useApiData(
    () => personnesApi.getAll("ENCADRANT"),
    [] as PersonneResponse[],
  );
  const { data: etudiants } = useApiData(
    () => personnesApi.getAll("ETUDIANT"),
    [] as PersonneResponse[],
  );

  const visites: VisiteDisplay[] = useApi
    ? apiVisites.map(toDisplay)
    : mockVisites.map((v) => ({ ...v, statut: v.statut as StatutV }));
  const entreprises = useApi
    ? apiEntreprises
        .filter((e) => e.statut === "VALIDEE")
        .map((e) => ({ id: String(e.id), nom: e.nom }))
    : mockEntreprises
        .filter((e) => e.statut === "validée")
        .map((e) => ({ id: e.id, nom: e.nom }));

  const sorted = [...visites].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
  const upcoming = sorted.filter(
    (v) => v.statut === "planifiée" && new Date(v.date) > new Date(),
  );

  const color = (s: StatutV) =>
    ({
      planifiée: "bg-blue-100 text-blue-800",
      "en cours": "bg-amber-100 text-amber-800",
      terminée: "bg-green-100 text-green-800",
      annulée: "bg-red-100 text-red-800",
    })[s];
  const fmtDate = (d: string) => {
    try {
      return format(new Date(d), "EEEE d MMMM yyyy", { locale: fr });
    } catch {
      return d;
    }
  };

  const openCreate = () => {
    setForm({
      entrepriseId: "",
      date: "",
      horaire: "",
      lieu: "",
      description: "",
      encadrantId: "",
      etudiantIds: [],
    });
    setIsCreateOpen(true);
  };
  const openEdit = (v: VisiteDisplay) => {
    setForm({
      entrepriseId: v.entrepriseId,
      date: v.date,
      horaire: v.horaire,
      lieu: v.lieu,
      description: v.description,
      encadrantId: v.encadrantId || "",
      etudiantIds: v.etudiantIds || [],
    });
    setSelectedVisite(v);
  };

  const toggleEtudiant = (id: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      etudiantIds: checked
        ? [...prev.etudiantIds, id]
        : prev.etudiantIds.filter((x) => x !== id),
    }));
  };

  const handleSave = async () => {
    if (!useApi) {
      setIsCreateOpen(false);
      setSelectedVisite(null);
      return;
    }
    setActionLoading(true);
    try {
      const p = {
        entrepriseId: Number(form.entrepriseId),
        date: form.date,
        horaire: form.horaire,
        lieu: form.lieu,
        description: form.description,
        encadrantId: form.encadrantId ? Number(form.encadrantId) : undefined,
        etudiantIds: form.etudiantIds.map((id) => Number(id)),
        materiel: selectedVisite?.materiel || [],
      };
      if (selectedVisite) await visitesApi.update(Number(selectedVisite.id), p);
      else await visitesApi.create(p);
      refetch();
    } finally {
      setActionLoading(false);
      setIsCreateOpen(false);
      setSelectedVisite(null);
    }
  };

  const handleAnnuler = async (v: VisiteDisplay) => {
    if (!useApi) return;
    setActionLoading(true);
    try {
      await visitesApi.changerStatut(Number(v.id), "ANNULEE");
      refetch();
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Planification des visites
          </h1>
          <p className="text-slate-500 mt-1">
            Créez, modifiez et gérez les visites techniques
          </p>
        </div>
        <div className="flex gap-2">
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
          {(role === "admin" || role === "encadrant") && (
            <Button onClick={openCreate}>
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle visite
            </Button>
          )}
        </div>
      </div>
      {loading && (
        <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Chargement...</span>
        </div>
      )}
      {!loading && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                ["Visites planifiées", "planifiée", "blue"],
                ["En cours", "en cours", "amber"],
                ["Terminées", "terminée", "green"],
                ["Annulées", "annulée", "red"],
              ] as const
            ).map(([label, statut, c]) => (
              <Card key={statut}>
                <CardHeader className="pb-3">
                  <CardDescription>{label}</CardDescription>
                  <CardTitle className={`text-2xl text-${c}-600`}>
                    {visites.filter((v) => v.statut === statut).length}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
          {upcoming.length > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle>Prochaines visites</CardTitle>
                <CardDescription>Visites planifiées à venir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcoming.slice(0, 3).map((v) => (
                    <div
                      key={v.id}
                      className="bg-white rounded-lg p-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="w-4 h-4 text-blue-600" />
                          <h4 className="font-medium text-slate-900">
                            {v.entreprise}
                          </h4>
                        </div>
                        <div className="space-y-1 text-sm text-slate-600">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-3 h-3" />
                            <span>{fmtDate(v.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            <span>{v.horaire}</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(v)}
                      >
                        Détails
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Calendrier des visites</CardTitle>
                  <CardDescription>Vue d'ensemble</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    Liste
                  </Button>
                  <Button
                    variant={viewMode === "calendar" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("calendar")}
                  >
                    Calendrier
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === "list" ? (
                <div className="space-y-3">
                  {sorted.map((visite) => (
                    <Card
                      key={visite.id}
                      className="hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-semibold text-slate-900 mb-1">
                                  {visite.entreprise}
                                </h3>
                                <p className="text-sm text-slate-600 line-clamp-2">
                                  {visite.description}
                                </p>
                              </div>
                              <Badge className={color(visite.statut)}>
                                {visite.statut}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-slate-600">
                                <CalendarIcon className="w-4 h-4" />
                                <span>{fmtDate(visite.date)}</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="w-4 h-4" />
                                <span>{visite.horaire}</span>
                              </div>
                              <div className="flex items-start gap-2 text-slate-600">
                                <MapPin className="w-4 h-4 mt-0.5" />
                                <span className="line-clamp-1">
                                  {visite.lieu}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-600">
                                <Users className="w-4 h-4" />
                                <span>{visite.participants} participants</span>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {visite.encadrantNom && (
                                <Badge className="text-xs bg-indigo-100 text-indigo-800 border border-indigo-200">
                                  Encadrant: {visite.encadrantNom}
                                </Badge>
                              )}
                              {(visite.etudiantNoms || []).map((nom, i) => (
                                <Badge
                                  key={i}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {nom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          {(role === "admin" || role === "encadrant") && (
                            <div className="flex lg:flex-col gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 lg:flex-none"
                                onClick={() => openEdit(visite)}
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Modifier
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 lg:flex-none text-red-600"
                                onClick={() => handleAnnuler(visite)}
                                disabled={actionLoading}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Annuler
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 rounded-lg p-8 text-center">
                  <CalendarIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">
                    Vue calendrier en développement
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
      <Dialog
        open={isCreateOpen || !!selectedVisite}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateOpen(false);
            setSelectedVisite(null);
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedVisite
                ? "Modifier la visite"
                : "Créer une nouvelle visite"}
            </DialogTitle>
            <DialogDescription>
              Remplissez les informations de la visite
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Entreprise</Label>
              <Select
                value={form.entrepriseId}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, entrepriseId: v }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une entreprise" />
                </SelectTrigger>
                <SelectContent>
                  {entreprises.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      {e.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, date: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Horaire</Label>
                <Input
                  placeholder="09:00 - 16:00"
                  value={form.horaire}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, horaire: e.target.value }))
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Lieu</Label>
              <Input
                placeholder="Adresse complète"
                value={form.lieu}
                onChange={(e) =>
                  setForm((f) => ({ ...f, lieu: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Encadrant (1 seul)</Label>
              <Select
                value={form.encadrantId}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, encadrantId: v }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un encadrant" />
                </SelectTrigger>
                <SelectContent>
                  {encadrants.map((p) => (
                    <SelectItem
                      key={p.utilisateurId}
                      value={String(p.utilisateurId)}
                    >
                      {p.nom} {p.prenom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Étudiants (plusieurs)</Label>
              <div className="max-h-44 overflow-y-auto border rounded-md p-3 space-y-2">
                {etudiants.map((p) => {
                  const id = String(p.utilisateurId);
                  const checked = form.etudiantIds.includes(id);
                  return (
                    <label key={id} className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) =>
                          toggleEtudiant(id, value === true)
                        }
                      />
                      <span>
                        {p.nom} {p.prenom}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsCreateOpen(false);
                setSelectedVisite(null);
              }}
            >
              Annuler
            </Button>
            <Button onClick={handleSave} disabled={actionLoading}>
              {actionLoading && (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              )}
              {selectedVisite ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
