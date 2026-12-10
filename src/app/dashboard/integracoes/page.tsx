"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Cpu,
  MessageSquare,
  Save,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  Volume2,
  Sparkles,
  Copy,
} from 'lucide-react';
import { useLegacyData } from '@/hooks/use-legacy-data';
import { useToast } from '@/hooks/use-toast';
import { BetaBadge } from '@/components/ui/beta-badge';

export default function IntegracoesPage() {
  const { toast } = useToast();
  const { settings, saveLegacySettings } = useLegacyData();

  const [elevenlabsKey, setElevenlabsKey] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [whatsappProvider, setWhatsappProvider] = useState<'meta_official' | 'evolution_api'>('meta_official');
  const [metaAccessToken, setMetaAccessToken] = useState('');
  const [metaPhoneNumberId, setMetaPhoneNumberId] = useState('');
  const [metaVerifyToken, setMetaVerifyToken] = useState('minhaheranca_webhook_token');
  const [evolutionBaseUrl, setEvolutionBaseUrl] = useState('');
  const [evolutionApiKey, setEvolutionApiKey] = useState('');
  const [evolutionInstance, setEvolutionInstance] = useState('');

  const [saving, setSaving] = useState(false);
  const [checkingEleven, setCheckingEleven] = useState(false);
  const [elevenStatus, setElevenStatus] = useState<any>(null);
  const [checkingOllama, setCheckingOllama] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState<any>(null);
  const [webhookUrl, setWebhookUrl] = useState('/api/whatsapp/webhook');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWebhookUrl(`${window.location.origin}/api/whatsapp/webhook`);
    }
  }, []);

  useEffect(() => {
    setElevenlabsKey(settings.elevenlabsKey || '');
    setGroqKey(settings.groqKey || '');
    setOpenaiKey(settings.openaiKey || '');
    setGeminiKey(settings.geminiKey || '');
    setWhatsappProvider(settings.whatsappProvider || 'meta_official');
    setMetaAccessToken(settings.metaAccessToken || '');
    setMetaPhoneNumberId(settings.metaPhoneNumberId || '');
    setMetaVerifyToken(settings.metaVerifyToken || 'minhaheranca_webhook_token');
    setEvolutionBaseUrl(settings.evolutionBaseUrl || '');
    setEvolutionApiKey(settings.evolutionApiKey || '');
    setEvolutionInstance(settings.evolutionInstance || '');
  }, [settings]);

  const handleCheckElevenLabs = async () => {
    setCheckingEleven(true);
    try {
      const res = await fetch('/api/legacy/elevenlabs-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ elevenlabsKey }),
      });
      const data = await res.json();
      setElevenStatus(data);
      toast({
        variant: data.valid ? 'default' : 'destructive',
        title: data.valid ? 'ElevenLabs validada' : 'Falha na validação',
        description: data.message,
      });
    } finally {
      setCheckingEleven(false);
    }
  };

  const handleCheckOllama = async () => {
    setCheckingOllama(true);
    try {
      const res = await fetch('/api/legacy/ai-status');
      const data = await res.json();
      setOllamaStatus(data);
    } finally {
      setCheckingOllama(false);
    }
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveLegacySettings({
        elevenlabsKey: elevenlabsKey.trim(),
        groqKey: groqKey.trim(),
        openaiKey: openaiKey.trim(),
        geminiKey: geminiKey.trim(),
        whatsappProvider,
        metaAccessToken: metaAccessToken.trim(),
        metaPhoneNumberId: metaPhoneNumberId.trim(),
        metaVerifyToken: metaVerifyToken.trim() || 'minhaheranca_webhook_token',
        evolutionBaseUrl: evolutionBaseUrl.trim(),
        evolutionApiKey: evolutionApiKey.trim(),
        evolutionInstance: evolutionInstance.trim(),
      });
      toast({
        title: 'Configurações salvas!',
        description: 'As chaves de IA, Voz e WhatsApp foram atualizadas com segurança.',
      });
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao salvar', description: err?.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:p-6 max-w-4xl">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-3xl font-black tracking-tighter text-glow">WhatsApp & APIs de IA / Voz</h1>
          <BetaBadge size="sm" />
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Configure os motores de clonagem biométrica vocal (ElevenLabs), inteligência biográfica (Groq / OpenAI / Gemini / Ollama) e disparo oficial no WhatsApp.
        </p>
      </div>

      {/* Ollama Local Status */}
      <Card className="border-emerald-500/30">
        <CardHeader className="pb-3 flex flex-row items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-base">IA Local Open-Source (Ollama On-Premise)</CardTitle>
              <CardDescription className="text-xs">
                Opcional: motor privado rodando em servidor próprio para diálogo e análise multimodal de fotos.
              </CardDescription>
            </div>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={handleCheckOllama} disabled={checkingOllama}>
            {checkingOllama ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 mr-1.5" />}
            Verificar Servidor Local
          </Button>
        </CardHeader>
        {ollamaStatus && (
          <CardContent className="pt-0">
            <div className="p-3 rounded-xl bg-muted/50 border border-border text-xs flex items-center justify-between flex-wrap gap-2">
              <span>
                Host: <code>{ollamaStatus.host}</code> • Modelo padrão: <code>{ollamaStatus.activeModel}</code>
              </span>
              <Badge variant={ollamaStatus.online ? 'default' : 'secondary'}>
                {ollamaStatus.online ? 'Online' : 'Offline (usando APIs na nuvem)'}
              </Badge>
            </div>
          </CardContent>
        )}
      </Card>

      <form onSubmit={handleSaveAll} className="space-y-6">
        {/* Voz & IA */}
        <Card className="card-glow">
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <Cpu className="w-5 h-5 text-primary" />
              <div>
                <CardTitle className="text-lg">Motores de Voz (ElevenLabs) & Inteligência Artificial</CardTitle>
                <CardDescription>
                  Usados pelo Estúdio de Avatar Digital, Auditoria IFC, Transcrição Whisper e Chat ao Vivo.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>ElevenLabs API Key (Clonagem de Voz & Text-to-Speech HD)</Label>
              <div className="flex gap-2">
                <Input
                  type="password"
                  value={elevenlabsKey}
                  onChange={(e) => setElevenlabsKey(e.target.value)}
                  placeholder="sk_..."
                />
                <Button type="button" variant="outline" onClick={handleCheckElevenLabs} disabled={checkingEleven}>
                  {checkingEleven ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4 mr-1.5" />}
                  Validar
                </Button>
              </div>
              {elevenStatus && (
                <p className={`text-xs ${elevenStatus.canClone ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {elevenStatus.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Groq API Key (Recomendado — LLM + Whisper)</Label>
                <Input
                  type="password"
                  value={groqKey}
                  onChange={(e) => setGroqKey(e.target.value)}
                  placeholder="gsk_..."
                />
              </div>
              <div className="space-y-1.5">
                <Label>OpenAI API Key (Opcional)</Label>
                <Input
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  placeholder="sk-proj-..."
                />
              </div>
              <div className="space-y-1.5">
                <Label>Google Gemini API Key (Opcional)</Label>
                <Input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="AIzaSy..."
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* WhatsApp Oficial */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-emerald-500" />
              <div>
                <CardTitle className="text-lg">Integração WhatsApp Oficial</CardTitle>
                <CardDescription>
                  Conecte via API Oficial da Meta (WhatsApp Cloud API) ou Evolution API / Z-API para conversar pelo WhatsApp.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Provedor do WhatsApp</Label>
              <Select value={whatsappProvider} onValueChange={(v: any) => setWhatsappProvider(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="meta_official">API Oficial Meta (WhatsApp Cloud API)</SelectItem>
                  <SelectItem value="evolution_api">Evolution API / Gateway WhatsApp</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {whatsappProvider === 'meta_official' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Meta Access Token (Permanente)</Label>
                  <Input
                    type="password"
                    value={metaAccessToken}
                    onChange={(e) => setMetaAccessToken(e.target.value)}
                    placeholder="EAAG..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone Number ID (Meta)</Label>
                  <Input
                    value={metaPhoneNumberId}
                    onChange={(e) => setMetaPhoneNumberId(e.target.value)}
                    placeholder="Ex: 1092837465123"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>URL da Evolution API</Label>
                  <Input
                    value={evolutionBaseUrl}
                    onChange={(e) => setEvolutionBaseUrl(e.target.value)}
                    placeholder="https://sua-api.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>API Key da Instância</Label>
                  <Input
                    type="password"
                    value={evolutionApiKey}
                    onChange={(e) => setEvolutionApiKey(e.target.value)}
                    placeholder="Sua apikey"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Nome da Instância</Label>
                  <Input
                    value={evolutionInstance}
                    onChange={(e) => setEvolutionInstance(e.target.value)}
                    placeholder="minhaheranca_instance"
                  />
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-muted/40 border border-emerald-500/25 text-xs space-y-1.5">
              <div className="font-bold text-emerald-500 flex items-center justify-between">
                <span>URL de Webhook para receber mensagens do WhatsApp:</span>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs"
                  onClick={() => {
                    navigator.clipboard?.writeText(webhookUrl);
                    toast({ title: 'URL copiada!' });
                  }}
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copiar
                </Button>
              </div>
              <code className="block bg-background p-2 rounded border border-border break-all">{webhookUrl}</code>
              <div className="text-muted-foreground">
                Verify Token: <strong className="text-foreground">{metaVerifyToken}</strong>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={saving} className="button-glow font-bold">
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Salvar Todas as Configurações
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </main>
  );
}
