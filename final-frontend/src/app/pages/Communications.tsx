import { useState } from "react";
import {
  Send,
  Bell,
  AlertCircle,
  Info,
  Calendar,
  Filter,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { useApp } from "../context/AppContext";
import {
  notificationsApi,
  visitesApi,
  NotificationResponse,
  VisiteResponse,
} from "../api/apiService";
import { mockNotifications, mockVisites } from "../data/mockData";
import { useApiData } from "../api/useApiData";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Communications() {
  const { useApi, role } = useApp();
  const [filterType, setFilterType] = useState("tous");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [form, setForm] = useState({
    titre: "",
    message: "",
    type: "ANNONCE",
    destinataires: "ETUDIANT",
    visiteId: "",
  });

  const {
    data: apiNotifs,
    loading,
    refetch,
  } = useApiData(notificationsApi.getAll, [] as NotificationResponse[]);
  const { data: apiVisites } = useApiData(
    visitesApi.getAll,
    [] as VisiteResponse[],
  );

  const notifs = useApi
    ? apiNotifs.map((n) => ({
        id: String(n.id),
        titre: n.titre,
        message: n.message,
        date: n.date,
        type: n.type.toLowerCase() as
          | "rappel"
          | "annonce"
          | "alerte"
          | "changement",
        destinataires: n.destinataires.map((d) => d.toLowerCase()) as (
          | "admin"
          | "encadrant"
          | "etudiant"
        )[],
        visiteId: n.visiteId ? String(n.visiteId) : undefined,
      }))
    : mockNotifications;

  const visites = useApi
    ? apiVisites.map((v) => ({ id: String(v.id), nom: v.entrepriseNom }))
    : mockVisites.map((v) => ({ id: v.id, nom: v.entreprise }));

  const filtered = notifs.filter((n) => {
    const matchType = filterType === "tous" || n.type === filterType;
    const matchRole =
      n.destinataires.includes(role as "admin" | "encadrant" | "etudiant") ||
      role === "admin";
    return matchType && matchRole;
  });

  const typeIcon = (t: string) => {
    if (t === "rappel") return <Calendar className="w-4 h-4" />;
    if (t === "alerte") return <AlertCircle className="w-4 h-4" />;
    if (t === "changement") return <Bell className="w-4 h-4" />;
    return <Info className="w-4 h-4" />;
  };
  const typeColor = (t: string) => {
    if (t === "rappel") return "bg-blue-100 text-blue-800";
    if (t === "alerte") return "bg-red-100 text-red-800";
    if (t === "changement") return "bg-amber-100 text-amber-800";
    return "bg-slate-100 text-slate-700";
  };
  const fmtDate = (d: string) => {
    try {
      return format(new Date(d), "dd MMM yyyy HH:mm", { locale: fr });
    } catch {
      return d;
    }
  };

  const handleSend = async () => {
    if (!useApi) {
      setIsCreateOpen(false);
      return;
    }
    if (!form.titre || !form.message) return;
    setActionLoading(true);
    try {
      await notificationsApi.create({
        titre: form.titre,
        message: form.message,
        type: form.type as "RAPPEL" | "ANNONCE" | "ALERTE" | "CHANGEMENT",
        destinataires: [
          form.destinataires as "ADMIN" | "ENCADRANT" | "ETUDIANT",
        ],
        visiteId: form.visiteId ? Number(form.visiteId) : undefined,
      });
      setForm({
        titre: "",
        message: "",
        type: "ANNONCE",
        destinataires: "ETUDIANT",
        visiteId: "",
      });
      setIsCreateOpen(false);
      refetch();
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Communications
          </h1>
          <p className="text-slate-500 mt-1">
            Gérez les notifications et communications avec les participants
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
            <Button onClick={() => setIsCreateOpen(true)}>
              <Send className="w-4 h-4 mr-2" />
              Envoyer notification
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Tous les types</SelectItem>
                <SelectItem value="rappel">Rappel</SelectItem>
                <SelectItem value="annonce">Annonce</SelectItem>
                <SelectItem value="alerte">Alerte</SelectItem>
                <SelectItem value="changement">Changement</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex items-center justify-center py-8 gap-2 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Chargement...</span>
        </div>
      )}

      {!loading && (
        <div className="space-y-3">
          {filtered.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center text-slate-500">
                Aucune notification
              </CardContent>
            </Card>
          )}
          {filtered.map((notif) => (
            <Card key={notif.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-full ${typeColor(notif.type)}`}>
                    {typeIcon(notif.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-slate-900">
                          {notif.titre}
                        </h4>
                        <p className="text-sm text-slate-600 mt-1">
                          {notif.message}
                        </p>
                      </div>
                      <Badge className={typeColor(notif.type)}>
                        {notif.type}
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span>{fmtDate(notif.date)}</span>
                      <span>→ {notif.destinataires.join(", ")}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Envoyer une notification</DialogTitle>
            <DialogDescription>
              Rédigez et envoyez une communication aux participants
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Titre</Label>
              <Input
                value={form.titre}
                onChange={(e) =>
                  setForm((f) => ({ ...f, titre: e.target.value }))
                }
                placeholder="Titre de la notification"
              />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                placeholder="Contenu du message"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RAPPEL">Rappel</SelectItem>
                    <SelectItem value="ANNONCE">Annonce</SelectItem>
                    <SelectItem value="ALERTE">Alerte</SelectItem>
                    <SelectItem value="CHANGEMENT">Changement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Destinataires</Label>
                <Select
                  value={form.destinataires}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, destinataires: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ETUDIANT">Étudiants</SelectItem>
                    <SelectItem value="ENCADRANT">Encadrants</SelectItem>
                    <SelectItem value="ADMIN">Admins</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Visite concernée (optionnel)</Label>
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
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSend}
              disabled={actionLoading || !form.titre || !form.message}
            >
              {actionLoading && (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              )}
              <Send className="w-4 h-4 mr-2" />
              Envoyer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
