import { useState } from "react";
import { AlertCircle, Send, Clock, MapPin } from "lucide-react";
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
import { mockVisites } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { visitesApi, VisiteResponse } from "../api/apiService";
import { useApiData } from "../api/useApiData";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";

interface InstantMessage {
  id: string;
  type: "info" | "changement" | "urgence";
  message: string;
  date: string;
  auteur: string;
}

export default function CommunicationInstantanee() {
  const { role, useApi } = useApp();
  const [selectedVisiteId, setSelectedVisiteId] = useState<string>("");
  const [isNewMessageOpen, setIsNewMessageOpen] = useState(false);
  const [messageType, setMessageType] = useState<
    "info" | "changement" | "urgence"
  >("info");

  const { data: apiVisites } = useApiData(
    visitesApi.getAll,
    [] as VisiteResponse[],
  );

  const visites = useApi
    ? apiVisites.map((v) => ({
        id: String(v.id),
        entrepriseNom: v.entrepriseNom,
        date: v.date,
      }))
    : mockVisites.map((v) => ({
        id: v.id,
        entrepriseNom: v.entreprise,
        date: v.date,
      }));

  // Set initial selected visite when visites load
  if (!selectedVisiteId && visites.length > 0) {
    setSelectedVisiteId(visites[0].id);
  }

  // Mock instant messages
  const [messages] = useState<InstantMessage[]>([
    {
      id: "1",
      type: "info",
      message:
        "Nous sommes arrivés sur site. La visite commence dans 10 minutes.",
      date: "2026-02-16T09:20:00",
      auteur: "Dr. Laurent Blanc",
    },
    {
      id: "2",
      type: "changement",
      message:
        "Modification du programme : la visite de l'atelier 2 est avancée à 11h00 au lieu de 14h00.",
      date: "2026-02-16T10:30:00",
      auteur: "Prof. Anne Rousseau",
    },
    {
      id: "3",
      type: "info",
      message:
        "Pause déjeuner à la cantine de l'entreprise. Rendez-vous à 13h30 pour la reprise.",
      date: "2026-02-16T12:00:00",
      auteur: "Dr. Laurent Blanc",
    },
    {
      id: "4",
      type: "urgence",
      message:
        "Léger retard prévu. Départ du site reporté à 16h30 au lieu de 16h00.",
      date: "2026-02-16T15:45:00",
      auteur: "Prof. Anne Rousseau",
    },
  ]);

  const selectedVisite = visites.find((v) => v.id === selectedVisiteId);

  const canSendMessages = role === "admin" || role === "encadrant";

  const getTypeColor = (type: InstantMessage["type"]) => {
    switch (type) {
      case "info":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "changement":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "urgence":
        return "bg-red-100 text-red-800 border-red-300";
    }
  };

  const getTypeIcon = (type: InstantMessage["type"]) => {
    switch (type) {
      case "urgence":
        return <AlertCircle className="w-5 h-5" />;
      case "changement":
        return <Clock className="w-5 h-5" />;
      case "info":
        return <MapPin className="w-5 h-5" />;
    }
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Communication instantanée
          </h1>
          <p className="text-slate-500 mt-1">
            Messages urgents et mises à jour en temps réel
          </p>
        </div>
        {canSendMessages && (
          <Button onClick={() => setIsNewMessageOpen(true)}>
            <Send className="w-4 h-4 mr-2" />
            Nouveau message
          </Button>
        )}
      </div>

      {/* Visit Selector */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <label className="text-sm font-medium text-slate-900 flex-shrink-0">
              Visite :
            </label>
            <Select
              value={selectedVisiteId}
              onValueChange={setSelectedVisiteId}
            >
              <SelectTrigger className="w-full sm:w-[400px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {visites.map((visite) => (
                  <SelectItem key={visite.id} value={visite.id}>
                    {visite.entrepriseNom} - {visite.date}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {selectedVisite && (
        <>
          {/* Alert for Urgent Messages */}
          {messages.some((m) => m.type === "urgence") && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Alerte urgente</AlertTitle>
              <AlertDescription>
                Il y a des messages urgents qui nécessitent votre attention.
              </AlertDescription>
            </Alert>
          )}

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Messages totaux</CardDescription>
                <CardTitle className="text-2xl">{messages.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Informations</CardDescription>
                <CardTitle className="text-2xl text-blue-600">
                  {messages.filter((m) => m.type === "info").length}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Messages urgents</CardDescription>
                <CardTitle className="text-2xl text-red-600">
                  {messages.filter((m) => m.type === "urgence").length}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Messages Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Fil de communication</CardTitle>
              <CardDescription>
                Messages envoyés pendant la visite (temps réel)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`border-2 rounded-lg p-4 ${getTypeColor(message.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">{getTypeIcon(message.type)}</div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {message.type.toUpperCase()}
                          </Badge>
                          <span className="text-xs font-medium">
                            {formatTime(message.date)}
                          </span>
                        </div>
                        <p className="text-sm font-medium mb-2">
                          {message.message}
                        </p>
                        <p className="text-xs opacity-75">
                          Par {message.auteur}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          {canSendMessages && (
            <Card className="bg-slate-50">
              <CardHeader>
                <CardTitle className="text-base">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Button
                    variant="outline"
                    className="h-auto flex-col gap-2 p-4"
                    onClick={() => {
                      setMessageType("info");
                      setIsNewMessageOpen(true);
                    }}
                  >
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">Information</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex-col gap-2 p-4"
                    onClick={() => {
                      setMessageType("changement");
                      setIsNewMessageOpen(true);
                    }}
                  >
                    <Clock className="w-5 h-5 text-amber-600" />
                    <span className="text-sm">Changement</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex-col gap-2 p-4 border-red-300 hover:bg-red-50"
                    onClick={() => {
                      setMessageType("urgence");
                      setIsNewMessageOpen(true);
                    }}
                  >
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <span className="text-sm">Urgence</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* New Message Dialog */}
      {canSendMessages && (
        <Dialog open={isNewMessageOpen} onOpenChange={setIsNewMessageOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Envoyer un message instantané</DialogTitle>
              <DialogDescription>
                Message visible immédiatement par tous les participants
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Type de message</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    type="button"
                    variant={messageType === "info" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMessageType("info")}
                  >
                    Info
                  </Button>
                  <Button
                    type="button"
                    variant={
                      messageType === "changement" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setMessageType("changement")}
                  >
                    Changement
                  </Button>
                  <Button
                    type="button"
                    variant={messageType === "urgence" ? "default" : "outline"}
                    size="sm"
                    className={
                      messageType === "urgence"
                        ? "bg-red-600 hover:bg-red-700"
                        : ""
                    }
                    onClick={() => setMessageType("urgence")}
                  >
                    Urgence
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Votre message court et clair..."
                  rows={4}
                />
                <p className="text-xs text-slate-500">
                  Le message sera envoyé à tous les participants de la visite
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsNewMessageOpen(false)}
              >
                Annuler
              </Button>
              <Button
                onClick={() => setIsNewMessageOpen(false)}
                className={
                  messageType === "urgence" ? "bg-red-600 hover:bg-red-700" : ""
                }
              >
                <Send className="w-4 h-4 mr-2" />
                Envoyer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
