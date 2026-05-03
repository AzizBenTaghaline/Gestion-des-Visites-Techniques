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
} from "../api/useApiData";

export default function Activites() {
  const { useApi } = useApp();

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
                <div className="text-right">
                  <p className="text-sm text-slate-500 mb-1">Progression</p>
                  <Progress value={progress} className="w-32" />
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
                            <Badge className={getColor(act.statut)}>
                              {act.statut}
                            </Badge>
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
    </div>
  );
}
