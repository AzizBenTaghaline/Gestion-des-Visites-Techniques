import { useState } from "react";
import { Star, TrendingUp, RefreshCw, Loader2 } from "lucide-react";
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
import { Progress } from "../components/ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { mockVisites, mockEvaluations } from "../data/mockData";
import { useApp } from "../context/AppContext";
import {
  evaluationsApi,
  visitesApi,
  EvaluationResponse,
  VisiteResponse,
} from "../api/apiService";
import { useApiData } from "../api/useApiData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Evaluation() {
  const { useApi, role, userInfo } = useApp();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [selectedNote, setSelectedNote] = useState(5);
  const [form, setForm] = useState({ visiteId: "", commentaire: "" });

  const {
    data: apiEvals,
    loading,
    refetch,
  } = useApiData(evaluationsApi.getAll, [] as EvaluationResponse[]);
  const { data: apiVisites } = useApiData(
    visitesApi.getAll,
    [] as VisiteResponse[],
  );

  const evals = useApi
    ? apiEvals.map((e) => ({
        id: String(e.id),
        visiteId: String(e.visiteId),
        etudiantId: String(e.etudiantId),
        note: e.note,
        commentaire: e.commentaire,
        date: e.date,
        etudiantNom: e.etudiantNom,
      }))
    : mockEvaluations.map((e) => ({ ...e, etudiantNom: e.etudiantId }));

  const visites = useApi
    ? apiVisites.map((v) => ({ id: String(v.id), nom: v.entrepriseNom }))
    : mockVisites.map((v) => ({ id: v.id, nom: v.entreprise }));

  const avgNote =
    evals.length > 0
      ? (evals.reduce((s, e) => s + e.note, 0) / evals.length).toFixed(1)
      : "0";

  const repartition = [1, 2, 3, 4, 5].map((n) => ({
    note: `${n}★`,
    count: evals.filter((e) => e.note === n).length,
  }));

  const handleSubmit = async () => {
    if (!useApi) {
      setIsCreateOpen(false);
      return;
    }
    setActionLoading(true);
    try {
      await evaluationsApi.create({
        visiteId: Number(form.visiteId),
        etudiantId: userInfo?.id || 1,
        note: selectedNote,
        commentaire: form.commentaire,
      });
      refetch();
    } finally {
      setActionLoading(false);
      setIsCreateOpen(false);
    }
  };

  const renderStars = (
    n: number,
    interactive = false,
    onChange?: (n: number) => void,
  ) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${interactive ? "cursor-pointer" : ""} ${i <= n ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
          onClick={() => interactive && onChange?.(i)}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Suivi & Évaluation
          </h1>
          <p className="text-slate-500 mt-1">
            Analysez les retours et évaluations des visites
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
          {role === "etudiant" && (
            <Button onClick={() => setIsCreateOpen(true)}>
              <Star className="w-4 h-4 mr-2" />
              Évaluer une visite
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Note moyenne</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  {avgNote}{" "}
                  <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total évaluations</CardDescription>
                <CardTitle className="text-3xl">{evals.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Satisfaction</CardDescription>
                <CardTitle className="text-3xl">
                  {evals.length > 0
                    ? Math.round(
                        (evals.filter((e) => e.note >= 4).length /
                          evals.length) *
                          100,
                      )
                    : 0}
                  %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress
                  value={
                    evals.length > 0
                      ? Math.round(
                          (evals.filter((e) => e.note >= 4).length /
                            evals.length) *
                            100,
                        )
                      : 0
                  }
                />
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="evaluations">
            <TabsList>
              <TabsTrigger value="evaluations">Évaluations</TabsTrigger>
              <TabsTrigger value="stats">Statistiques</TabsTrigger>
            </TabsList>
            <TabsContent value="evaluations" className="mt-4">
              <div className="space-y-3">
                {evals.map((ev) => (
                  <Card key={ev.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {renderStars(ev.note)}
                            <span className="text-sm font-medium text-slate-900">
                              {ev.note}/5
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">
                            {ev.commentaire}
                          </p>
                          <p className="text-xs text-slate-400 mt-2">
                            {ev.date?.slice(0, 10)} · Visite #{ev.visiteId}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {evals.length === 0 && (
                  <Card>
                    <CardContent className="py-12 text-center text-slate-500">
                      Aucune évaluation
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
            <TabsContent value="stats" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Répartition des notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={repartition}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="note" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar
                        dataKey="count"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Évaluer une visite</DialogTitle>
            <DialogDescription>
              Donnez votre avis sur la visite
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
              <Label>Note</Label>
              <div className="flex gap-2 items-center">
                {renderStars(selectedNote, true, setSelectedNote)}
                <span className="text-sm text-slate-600">{selectedNote}/5</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Commentaire</Label>
              <Textarea
                rows={4}
                placeholder="Partagez votre expérience..."
                value={form.commentaire}
                onChange={(e) =>
                  setForm((f) => ({ ...f, commentaire: e.target.value }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSubmit} disabled={actionLoading}>
              {actionLoading && (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              )}
              Soumettre
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
