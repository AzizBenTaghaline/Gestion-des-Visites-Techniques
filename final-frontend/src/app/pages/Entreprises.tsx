import { useState } from "react";
import {
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Clock,
  XCircle,
  ExternalLink,
  Plus,
  Loader2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Alert, AlertDescription } from "../components/ui/alert";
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { mockEntreprises } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { entreprisesApi, EntrepriseResponse } from "../api/apiService";
import { useApiData, mapStatutEntreprise } from "../api/useApiData";

type StatutDisplay = "validée" | "en attente" | "refusée";

function toDisplay(e: EntrepriseResponse) {
  return {
    ...e,
    id: String(e.id),
    statut: mapStatutEntreprise(e.statut) as StatutDisplay,
  };
}

export default function Entreprises() {
  const { useApi, role } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatut, setFilterStatut] = useState<string>("tous");
  const [filterDepartement, setFilterDepartement] = useState<string>("tous");
  const [selectedEntreprise, setSelectedEntreprise] = useState<ReturnType<
    typeof toDisplay
  > | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [actionLoading, setActionLoading] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createError, setCreateError] = useState<string>("");
  const [createForm, setCreateForm] = useState({
    nom: "",
    departement: "",
    responsable: "",
    email: "",
    telephone: "",
    adresse: "",
    description: "",
  });

  // ── Fetch data (API or mock) ─────────────────────────────────────────────
  const {
    data: apiData,
    loading,
    error,
    refetch,
  } = useApiData(entreprisesApi.getAll, [] as EntrepriseResponse[]);

  // Normalize to display format
  const entreprises = useApi
    ? apiData.map(toDisplay)
    : mockEntreprises.map((e) => ({ ...e, statut: e.statut as StatutDisplay }));

  const departements = [
    "informatique",
    "mecantronique",
    "infotronique",
    "mecanique",
  ];

  const filtered = entreprises.filter((e) => {
    const matchSearch =
      e.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.departement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.responsable.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatut = filterStatut === "tous" || e.statut === filterStatut;
    const matchDepartement =
      filterDepartement === "tous" || e.departement === filterDepartement;
    return matchSearch && matchStatut && matchDepartement;
  });

  // ── Helpers ──────────────────────────────────────────────────────────────
  const getStatutIcon = (statut: StatutDisplay) => {
    switch (statut) {
      case "validée":
        return <CheckCircle className="w-4 h-4" />;
      case "en attente":
        return <Clock className="w-4 h-4" />;
      case "refusée":
        return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatutColor = (statut: StatutDisplay) => {
    switch (statut) {
      case "validée":
        return "bg-green-100 text-green-800";
      case "en attente":
        return "bg-amber-100 text-amber-800";
      case "refusée":
        return "bg-red-100 text-red-800";
    }
  };

  // ── Actions ───────────────────────────────────────────────────────────────
  const handleValider = async () => {
    if (!selectedEntreprise || !useApi) {
      setSelectedEntreprise(null);
      return;
    }
    setActionLoading(true);
    try {
      await entreprisesApi.changerStatut(
        Number(selectedEntreprise.id),
        "VALIDEE",
      );
      refetch();
    } finally {
      setActionLoading(false);
      setSelectedEntreprise(null);
    }
  };

  const handleRefuser = async () => {
    if (!selectedEntreprise || !useApi) {
      setSelectedEntreprise(null);
      return;
    }
    setActionLoading(true);
    try {
      await entreprisesApi.changerStatut(
        Number(selectedEntreprise.id),
        "REFUSEE",
      );
      refetch();
    } finally {
      setActionLoading(false);
      setSelectedEntreprise(null);
    }
  };

  const handleCreateEntreprise = async () => {
    if (!useApi || !createForm.nom || !createForm.departement) return;
    setCreateError("");
    setActionLoading(true);
    try {
      await entreprisesApi.create(createForm);
      setCreateForm({
        nom: "",
        departement: "",
        responsable: "",
        email: "",
        telephone: "",
        adresse: "",
        description: "",
      });
      setIsCreateOpen(false);
      refetch();
    } catch (error: any) {
      console.error("Erreur création:", error);
      const message =
        error.response?.data?.message ||
        error.message ||
        "Erreur lors de la création";
      setCreateError(message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Gestion des entreprises partenaires
            </h1>
            <p className="text-slate-500 mt-1">
              Consultez et gérez les profils des entreprises partenaires pour
              les visites techniques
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
            {role === "admin" && (
              <Button size="sm" onClick={() => setIsCreateOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
            )}
          </div>
        </div>

        {/* API status badge */}
        {useApi && (
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${error ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${error ? "bg-red-500" : "bg-green-500"}`}
              ></span>
              {error
                ? "Démo (API indisponible)"
                : "Connecté au backend Spring Boot"}
            </span>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total d'entreprises</CardDescription>
              <CardTitle className="text-2xl">
                {loading ? "…" : entreprises.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Entreprises validées</CardDescription>
              <CardTitle className="text-2xl text-green-600">
                {loading
                  ? "…"
                  : entreprises.filter((e) => e.statut === "validée").length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>En attente de validation</CardDescription>
              <CardTitle className="text-2xl text-amber-600">
                {loading
                  ? "…"
                  : entreprises.filter((e) => e.statut === "en attente").length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Chargement depuis le serveur...</span>
        </div>
      )}

      {/* Filters */}
      {!loading && (
        <>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Rechercher une entreprise, département, responsable..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatut} onValueChange={setFilterStatut}>
                  <SelectTrigger className="w-full lg:w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tous">Tous les statuts</SelectItem>
                    <SelectItem value="validée">Validée</SelectItem>
                    <SelectItem value="en attente">En attente</SelectItem>
                    <SelectItem value="refusée">Refusée</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={filterDepartement}
                  onValueChange={setFilterDepartement}
                >
                  <SelectTrigger className="w-full lg:w-[200px]">
                    <SelectValue placeholder="Département" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tous">Tous les départements</SelectItem>
                    {departements.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* View Tabs */}
          <Tabs
            value={viewMode}
            onValueChange={(v) => setViewMode(v as "cards" | "table")}
          >
            <TabsList>
              <TabsTrigger value="cards">Vue Cartes</TabsTrigger>
              <TabsTrigger value="table">Vue Tableau</TabsTrigger>
            </TabsList>

            <TabsContent value="cards" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((entreprise) => (
                  <Card
                    key={entreprise.id}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">
                            {entreprise.nom}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {entreprise.departement}
                          </CardDescription>
                        </div>
                        <Badge
                          className={`${getStatutColor(entreprise.statut)} gap-1`}
                        >
                          {getStatutIcon(entreprise.statut)}
                          {entreprise.statut}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{entreprise.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Phone className="w-4 h-4" />
                          <span>{entreprise.telephone}</span>
                        </div>
                        <div className="flex items-start gap-2 text-slate-600">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span className="text-xs">{entreprise.adresse}</span>
                        </div>
                      </div>
                      <div className="pt-3 border-t">
                        <p className="text-sm text-slate-600 mb-2">
                          <span className="font-medium">Responsable :</span>{" "}
                          {entreprise.responsable}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => setSelectedEntreprise(entreprise)}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Voir le profil détaillé
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="table" className="mt-6">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50 border-b">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Entreprise
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Département
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Responsable
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Contact
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Statut
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-slate-900">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {filtered.map((entreprise) => (
                          <tr key={entreprise.id} className="hover:bg-slate-50">
                            <td className="px-4 py-3">
                              <div className="font-medium text-slate-900">
                                {entreprise.nom}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-slate-600">
                              {entreprise.departement}
                            </td>
                            <td className="px-4 py-3 text-sm text-slate-600">
                              {entreprise.responsable}
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-slate-600">
                                <div className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  <span className="truncate max-w-[150px]">
                                    {entreprise.email}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 mt-1">
                                  <Phone className="w-3 h-3" />
                                  <span>{entreprise.telephone}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <Badge
                                className={`${getStatutColor(entreprise.statut)} gap-1`}
                              >
                                {getStatutIcon(entreprise.statut)}
                                {entreprise.statut}
                              </Badge>
                            </td>
                            <td className="px-4 py-3">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  setSelectedEntreprise(entreprise)
                                }
                              >
                                Détails
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {filtered.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-500">
                  Aucune entreprise ne correspond aux critères de recherche
                </p>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Detail Dialog */}
      <Dialog
        open={!!selectedEntreprise}
        onOpenChange={() => setSelectedEntreprise(null)}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {selectedEntreprise?.nom}
            </DialogTitle>
            <DialogDescription>
              {selectedEntreprise?.departement}
            </DialogDescription>
          </DialogHeader>
          {selectedEntreprise && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge
                  className={`${getStatutColor(selectedEntreprise.statut)} gap-1`}
                >
                  {getStatutIcon(selectedEntreprise.statut)}
                  {selectedEntreprise.statut}
                </Badge>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm text-slate-900 mb-2">
                    Description
                  </h4>
                  <p className="text-sm text-slate-600">
                    {selectedEntreprise.description}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-slate-900 mb-2">
                    Responsable
                  </h4>
                  <p className="text-sm text-slate-600">
                    {selectedEntreprise.responsable}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-slate-900 mb-2">
                    Contact
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail className="w-4 h-4" />
                      <a
                        href={`mailto:${selectedEntreprise.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {selectedEntreprise.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone className="w-4 h-4" />
                      <a
                        href={`tel:${selectedEntreprise.telephone}`}
                        className="text-blue-600 hover:underline"
                      >
                        {selectedEntreprise.telephone}
                      </a>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-slate-900 mb-2">
                    Adresse
                  </h4>
                  <div className="flex items-start gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{selectedEntreprise.adresse}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            {selectedEntreprise?.statut === "en attente" &&
              role === "admin" && (
                <>
                  <Button
                    variant="outline"
                    onClick={handleRefuser}
                    disabled={actionLoading}
                  >
                    {actionLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      "Refuser"
                    )}
                  </Button>
                  <Button onClick={handleValider} disabled={actionLoading}>
                    {actionLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      "Valider l'entreprise"
                    )}
                  </Button>
                </>
              )}
            {selectedEntreprise?.statut !== "en attente" && (
              <Button onClick={() => setSelectedEntreprise(null)}>
                Fermer
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog
        open={isCreateOpen}
        onOpenChange={(open) => {
          setIsCreateOpen(open);
          if (!open) setCreateError("");
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Ajouter une entreprise</DialogTitle>
            <DialogDescription>
              Enregistrez une nouvelle entreprise partenaire
            </DialogDescription>
          </DialogHeader>
          {createError && (
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {createError}
              </AlertDescription>
            </Alert>
          )}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nom de l'entreprise *</Label>
              <Input
                value={createForm.nom}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, nom: e.target.value }))
                }
                placeholder="Nom de l'entreprise"
              />
            </div>
            <div className="space-y-2">
              <Label>Département *</Label>
              <Select
                value={createForm.departement}
                onValueChange={(v) =>
                  setCreateForm((f) => ({ ...f, departement: v }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Département" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="informatique">informatique</SelectItem>
                  <SelectItem value="mecantronique">mecantronique</SelectItem>
                  <SelectItem value="infotronique">infotronique</SelectItem>
                  <SelectItem value="mecanique">mecanique</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Responsable</Label>
              <Input
                value={createForm.responsable}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, responsable: e.target.value }))
                }
                placeholder="Nom du responsable"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={createForm.email}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="contact@entreprise.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Téléphone</Label>
              <Input
                value={createForm.telephone}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, telephone: e.target.value }))
                }
                placeholder="Numéro de téléphone"
              />
            </div>
            <div className="space-y-2">
              <Label>Adresse</Label>
              <Input
                value={createForm.adresse}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, adresse: e.target.value }))
                }
                placeholder="Adresse de l'entreprise"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                rows={3}
                value={createForm.description}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="Description de l'entreprise"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleCreateEntreprise}
              disabled={
                actionLoading || !createForm.nom || !createForm.departement
              }
            >
              {actionLoading && (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              )}
              <Plus className="w-4 h-4 mr-2" />
              Ajouter l'entreprise
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
