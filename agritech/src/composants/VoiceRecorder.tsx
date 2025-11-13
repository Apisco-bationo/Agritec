import { useState } from "react";
import { Mic, Square, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const VoiceRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const { toast } = useToast();

  const startRecording = () => {
    setIsRecording(true);
    setTranscript("");
    toast({
      title: "Enregistrement...",
      description: "Parlez maintenant dans votre langue",
    });
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setTranscript("Je m'appelle Kouadio, je suis à Bouaké, je vends du maïs. J'ai 30 sacs à vendre à 12 000 F le sac.");
      toast({
        title: "Message reçu !",
        description: "Votre annonce a été créée avec succès",
      });
    }, 2000);
  };

  return (
    <Card className="mx-auto max-w-2xl p-8 bg-card">
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Enregistrez votre message</h3>
          <p className="text-muted-foreground">
            Appuyez sur le micro et parlez dans votre langue
          </p>
        </div>

        <div className="relative">
          <Button
            size="lg"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isProcessing}
            className={`h-32 w-32 rounded-full text-xl font-bold transition-all ${
              isRecording ? 'bg-destructive hover:bg-destructive/90 recording-pulse' : 'bg-primary hover:bg-primary/90'
            }`}
          >
            {isProcessing ? (
              <Loader2 className="h-12 w-12 animate-spin" />
            ) : isRecording ? (
              <Square className="h-12 w-12" />
            ) : (
              <Mic className="h-12 w-12" />
            )}
          </Button>
          {isRecording && (
            <div className="absolute inset-0 -z-10 animate-pulse rounded-full bg-destructive/20" />
          )}
        </div>

        <div className="w-full text-center">
          {isRecording && (
            <p className="text-sm font-medium text-destructive animate-pulse">
              ⚫ Enregistrement en cours...
            </p>
          )}
          {isProcessing && (
            <p className="text-sm font-medium text-muted-foreground">
              Traitement de votre message...
            </p>
          )}
        </div>

        {transcript && (
          <div className="w-full rounded-lg border border-border bg-accent/30 p-6">
            <p className="mb-2 text-sm font-medium text-muted-foreground">Transcription :</p>
            <p className="text-foreground">{transcript}</p>
            <div className="mt-4 flex gap-2">
              <Button className="flex-1">
                Confirmer et publier
              </Button>
              <Button variant="outline" onClick={() => setTranscript("")}>
                Réenregistrer
              </Button>
            </div>
          </div>
        )}

        <div className="w-full rounded-lg border border-border/50 bg-muted/30 p-4">
          <p className="text-center text-sm text-muted-foreground">
            💡 Astuce : Parlez clairement et mentionnez le produit, la quantité et le prix
          </p>
        </div>
      </div>
    </Card>
  );
};

export default VoiceRecorder;
