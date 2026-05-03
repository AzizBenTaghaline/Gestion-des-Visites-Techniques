import { useState } from "react";
import {
  FileText,
  Plus,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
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
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { mockComptesRendus, mockVisites } from "../data/mockData";
import { useApp } from "../context/AppContext";
import {
  comptesRendusApi,
  visitesApi,
  CompteRenduResponse,
  VisiteResponse,
} from "../api/apiService";
import { useApiData, mapStatutCompteRendu } from "../api/useApiData";

type StatutCR = "brouillon" | "soumis" | "validé" | "rejeté";

export default function ComptesRendus() {
  const { useApi, role, userInfo } = useApp();
  const [selectedCR, setSelectedCR] = useState<{
    id: string;
    visiteId: string;
    auteur: string;
    dateCreation: string;
    contenu: string;
    documents: string[];
    photos: string[];
    statut: StatutCR;
    commentaires?: string;
  } | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [form, setForm] = useState({ visiteId: "", contenu: "" });

  const {
    data: apiCRs,
    loading,
    refetch,
  } = useApiData(comptesRendusApi.getAll, [] as CompteRenduResponse[]);
  const { data: apiVisites } = useApiData(
    visitesApi.getAll,
    [] as VisiteResponse[],
  );

  const crs = useApi
    ? apiCRs.map((c) => ({
        id: String(c.id),
        visiteId: String(c.visiteId),
        auteur: c.auteur,
        dateCreation: c.dateCreation,
        contenu: c.contenu,
        documents: c.documents || [],
        photos: c.photos || [],
        statut: mapStatutCompteRendu(c.statut) as StatutCR,
        commentaires: c.commentaires,
      }))
    : mockComptesRendus.map((c) => ({ ...c, statut: c.statut as StatutCR }));

  const visites = useApi
    ? apiVisites.map((v) => ({ id: String(v.id), nom: v.entrepriseNom }))
    : mockVisites.map((v) => ({ id: v.id, nom: v.entreprise }));

  const getStatutColor = (s: StatutCR) =>
    ({
      brouillon: "bg-slate-100 text-slate-700",
      soumis: "bg-blue-100 text-blue-800",
      validé: "bg-green-100 text-green-800",
      rejeté: "bg-red-100 text-red-800",
    })[s];
  const getStatutIcon = (s: StatutCR) => {
    if (s === "validé") return <CheckCircle className="w-4 h-4" />;
    if (s === "rejeté") return <XCircle className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  const handleCreate = async () => {
    if (!useApi) {
      setIsCreateOpen(false);
      return;
    }
    setActionLoading(true);
    try {
      await comptesRendusApi.create({
        visiteId: Number(form.visiteId),
        contenu: form.contenu,
        auteur: userInfo?.email || "Utilisateur",
      });
      refetch();
    } finally {
      setActionLoading(false);
      setIsCreateOpen(false);
    }
  };

  const handleValider = async (id: string) => {
    if (!useApi) return;
    setActionLoading(true);
    try {
      await comptesRendusApi.changerStatut(Number(id), "VALIDE");
      refetch();
      setSelectedCR(null);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRejeter = async (id: string) => {
    if (!useApi) return;
    setActionLoading(true);
    try {
      await comptesRendusApi.changerStatut(Number(id), "REJETE");
      refetch();
      setSelectedCR(null);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Comptes rendus
          </h1>
          <p className="text-slate-500 mt-1">
            Rédigez et gérez les comptes rendus des visites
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
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nouveau compte rendu
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {(["brouillon", "soumis", "validé", "rejeté"] as StatutCR[]).map(
          (s) => (
            <Card key={s}>
              <CardHeader className="pb-3">
                <CardDescription className="capitalize">{s}</CardDescription>
                <CardTitle className="text-2xl">
                  {crs.filter((c) => c.statut === s).length}
                </CardTitle>
              </CardHeader>
            </Card>
          ),
        )}
      </div>

      <Tabs defaultValue="tous">
        <TabsList>
          <TabsTrigger value="tous">Tous</TabsTrigger>
          <TabsTrigger value="brouillon">Brouillons</TabsTrigger>
          <TabsTrigger value="soumis">Soumis</TabsTrigger>
          <TabsTrigger value="validé">Validés</TabsTrigger>
        </TabsList>
        {(["tous", "brouillon", "soumis", "validé"] as const).map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-4">
            {loading ? (
              <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Chargement...</span>
              </div>
            ) : (
              <div className="space-y-3">
                {crs
                  .filter((c) => tab === "tous" || c.statut === tab)
                  .map((cr) => (
                    <Card
                      key={cr.id}
                      className="hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <FileText className="w-5 h-5 text-slate-500" />
                              <div>
                                <h4 className="font-medium text-slate-900">
                                  Compte rendu — Visite #{cr.visiteId}
                                </h4>
                                <p className="text-sm text-slate-500">
                                  Par {cr.auteur} ·{" "}
                                  {cr.dateCreation?.slice(0, 10)}
                                </p>
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 line-clamp-2">
                              {cr.contenu?.substring(0, 150)}...
                            </p>
                            {cr.documents.length > 0 && (
                              <p className="text-xs text-slate-500 mt-2">
                                {cr.documents.length} document(s)
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col gap-2 items-end">
                            <Badge
                              className={`${getStatutColor(cr.statut)} gap-1`}
                            >
                              {getStatutIcon(cr.statut)}
                              {cr.statut}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedCR(cr)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Voir
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                {crs.filter((c) => tab === "tous" || c.statut === tab)
                  .length === 0 && (
                  <Card>
                    <CardContent className="py-12 text-center text-slate-500">
                      Aucun compte rendu
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={!!selectedCR} onOpenChange={() => setSelectedCR(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Compte rendu — Visite #{selectedCR?.visiteId}
            </DialogTitle>
            <DialogDescription>Par {selectedCR?.auteur}</DialogDescription>
          </DialogHeader>
          {selectedCR && (
            <div className="space-y-4">
              <Badge className={getStatutColor(selectedCR.statut)}>
                {selectedCR.statut}
              </Badge>
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans">
                  {selectedCR.contenu}
                </pre>
              </div>
              {selectedCR.commentaires && (
                <div className="bg-slate-50 p-3 rounded-md text-sm text-slate-600">
                  <strong>Commentaires :</strong> {selectedCR.commentaires}
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            {selectedCR?.statut === "soumis" && role === "admin" && (
              <>
                <Button
                  variant="outline"
                  onClick={() => handleRejeter(selectedCR.id)}
                  disabled={actionLoading}
                >
                  {actionLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Rejeter"
                  )}
                </Button>
                <Button
                  onClick={() => handleValider(selectedCR.id)}
                  disabled={actionLoading}
                >
                  {actionLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Valider"
                  )}
                </Button>
              </>
            )}
            {selectedCR?.statut !== "soumis" && (
              <Button onClick={() => setSelectedCR(null)}>Fermer</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouveau compte rendu</DialogTitle>
            <DialogDescription>
              Rédigez le compte rendu de la visite
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Visite</Label>
              <Select
                value={form.visiteId}
                onValueChange={(v) => setForm((f) => ({ ...f, visiteId: v }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une visite" />
                </SelectTrigger>
                <SelectContent>
                  {visites.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Contenu</Label>
              <Textarea
                rows={10}
                placeholder="Rédigez votre compte rendu..."
                value={form.contenu}
                onChange={(e) =>
                  setForm((f) => ({ ...f, contenu: e.target.value }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleCreate} disabled={actionLoading}>
              {actionLoading && (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              )}
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
