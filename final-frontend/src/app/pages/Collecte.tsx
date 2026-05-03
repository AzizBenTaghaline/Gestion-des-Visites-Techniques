import { useState } from "react";
import { Camera, FileText, Plus, Image as ImageIcon, File } from "lucide-react";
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
import { Input } from "../components/ui/input";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { useApp } from "../context/AppContext";
import { visitesApi, VisiteResponse } from "../api/apiService";
import { useApiData } from "../api/useApiData";

interface CollectionItem {
  id: string;
  type: "photo" | "document" | "note";
  titre: string;
  contenu: string;
  date: string;
}

export default function Collecte() {
  const { useApi } = useApp();
  const [selectedVisiteId, setSelectedVisiteId] = useState<string>("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [addType, setAddType] = useState<"photo" | "document" | "note">("note");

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

  // Mock collection data
  const [collections] = useState<CollectionItem[]>([
    {
      id: "1",
      type: "photo",
      titre: "Atelier de production",
      contenu: "photo1.jpg",
      date: "2026-02-16T10:30:00",
    },
    {
      id: "2",
      type: "note",
      titre: "Observations techniques",
      contenu:
        "Les étudiants ont montré un grand intérêt pour les robots collaboratifs. Discussion approfondie sur les systèmes de sécurité.",
      date: "2026-02-16T11:15:00",
    },
    {
      id: "3",
      type: "document",
      titre: "Présentation Industrie 4.0",
      contenu: "presentation_industrie_4_0.pdf",
      date: "2026-02-16T14:00:00",
    },
    {
      id: "4",
      type: "photo",
      titre: "Équipe avec les ingénieurs",
      contenu: "photo_groupe.jpg",
      date: "2026-02-16T15:30:00",
    },
    {
      id: "5",
      type: "note",
      titre: "Points à retenir",
      contenu:
        "Technologies IoT utilisées : capteurs industriels, plateforme cloud Azure, analyse prédictive avec machine learning.",
      date: "2026-02-16T16:00:00",
    },
  ]);

  const selectedVisite = visites.find((v) => v.id === selectedVisiteId);

  const photos = collections.filter((c) => c.type === "photo");
  const documents = collections.filter((c) => c.type === "document");
  const notes = collections.filter((c) => c.type === "note");

  const formatDate = (dateStr: string) => {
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
            Collecte d'informations
          </h1>
          <p className="text-slate-500 mt-1">
            Capturez photos, documents et observations pendant la visite
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter
        </Button>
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
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Photos</CardDescription>
                <CardTitle className="text-2xl">{photos.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Documents</CardDescription>
                <CardTitle className="text-2xl">{documents.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Notes</CardDescription>
                <CardTitle className="text-2xl">{notes.length}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="tous" className="space-y-4">
            <TabsList>
              <TabsTrigger value="tous">
                Tout ({collections.length})
              </TabsTrigger>
              <TabsTrigger value="photos">Photos ({photos.length})</TabsTrigger>
              <TabsTrigger value="documents">
                Documents ({documents.length})
              </TabsTrigger>
              <TabsTrigger value="notes">Notes ({notes.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="tous" className="space-y-3">
              {collections.map((item) => (
                <Card
                  key={item.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          item.type === "photo"
                            ? "bg-purple-100"
                            : item.type === "document"
                              ? "bg-blue-100"
                              : "bg-green-100"
                        }`}
                      >
                        {item.type === "photo" && (
                          <Camera className="w-5 h-5 text-purple-600" />
                        )}
                        {item.type === "document" && (
                          <File className="w-5 h-5 text-blue-600" />
                        )}
                        {item.type === "note" && (
                          <FileText className="w-5 h-5 text-green-600" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-slate-900">
                            {item.titre}
                          </h4>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {item.type}
                            </Badge>
                            <span className="text-xs text-slate-500">
                              {formatDate(item.date)}
                            </span>
                          </div>
                        </div>

                        {item.type === "note" ? (
                          <p className="text-sm text-slate-600">
                            {item.contenu}
                          </p>
                        ) : (
                          <p className="text-sm text-slate-500 italic">
                            {item.contenu}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="photos" className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {photos.map((photo) => (
                  <Card
                    key={photo.id}
                    className="hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div className="aspect-video bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mb-3">
                        <ImageIcon className="w-12 h-12 text-purple-400" />
                      </div>
                      <h4 className="font-medium text-slate-900 mb-1">
                        {photo.titre}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {formatDate(photo.date)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-3">
              {documents.map((doc) => (
                <Card
                  key={doc.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <File className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900">
                          {doc.titre}
                        </h4>
                        <p className="text-sm text-slate-500">{doc.contenu}</p>
                      </div>
                      <span className="text-xs text-slate-500">
                        {formatDate(doc.date)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="notes" className="space-y-3">
              {notes.map((note) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-slate-900">
                            {note.titre}
                          </h4>
                          <span className="text-xs text-slate-500">
                            {formatDate(note.date)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">{note.contenu}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </>
      )}

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ajouter du contenu</DialogTitle>
            <DialogDescription>
              Capturez des informations pendant la visite
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Type de contenu</Label>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant={addType === "photo" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setAddType("photo")}
                >
                  <Camera className="w-6 h-6" />
                  Photo
                </Button>
                <Button
                  variant={addType === "document" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setAddType("document")}
                >
                  <File className="w-6 h-6" />
                  Document
                </Button>
                <Button
                  variant={addType === "note" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setAddType("note")}
                >
                  <FileText className="w-6 h-6" />
                  Note
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="titre">Titre</Label>
              <Input id="titre" placeholder="Titre descriptif" />
            </div>

            {addType === "note" ? (
              <div className="space-y-2">
                <Label htmlFor="contenu">Contenu</Label>
                <Textarea
                  id="contenu"
                  placeholder="Vos observations et notes..."
                  rows={6}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="file">Fichier</Label>
                <Input
                  id="file"
                  type="file"
                  accept={addType === "photo" ? "image/*" : ".pdf,.doc,.docx"}
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsAddDialogOpen(false)}>
              <Plus className="w-4 h-4 mr-2" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
