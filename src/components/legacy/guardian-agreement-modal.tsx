"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShieldCheck, LockKeyhole } from 'lucide-react';

interface GuardianAgreementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accepted?: boolean;
  acceptedAt?: string | null;
  onAccept: () => Promise<void> | void;
}

export function GuardianAgreementModal({
  open,
  onOpenChange,
  accepted = false,
  acceptedAt,
  onAccept,
}: GuardianAgreementModalProps) {
  const [checked, setChecked] = useState(accepted);
  const [saving, setSaving] = useState(false);

  const handleConfirm = async () => {
    if (!checked) return;
    setSaving(true);
    try {
      await onAccept();
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader className="border-b border-border pb-4">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-500">
              <LockKeyhole className="w-3 h-3 mr-1" />
              Protocolo de Custódia & Sucessão Familiar
            </Badge>
            {accepted && (
              <Badge variant="secondary" className="text-emerald-500">
                Assinado
              </Badge>
            )}
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-black tracking-tight">
            Acordo do Guardião da Chave — Minha Herança Digital
          </DialogTitle>
          <DialogDescription>
            Governança Digital, Custódia do Cofre Biográfico e Transição de Legado Familiar
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4 my-2 max-h-[52vh]">
          <div className="space-y-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/25 text-foreground">
              <strong className="block text-primary mb-1">Importante</strong>
              Este Acordo rege a guarda solene e a ativação póstuma das memórias, cápsulas afetivas,
              Árvore Genealógica e Avatares Digitais preservados na plataforma <strong>Minha Herança Digital</strong>.
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-1">1. Definições Essenciais</h4>
              <p>
                <strong>Evento de Ativação da Chave:</strong> A transição segura que consolida o cofre de memórias e
                confere a autoridade de governança ao Guardião designado, acionada mediante confirmação de inatividade
                ou comprovação de sucessão.
              </p>
              <p className="mt-1">
                <strong>Guardião da Chave:</strong> A pessoa de inteira confiança designada pelo Titular para governar e
                liberar as cápsulas, memórias e interações do legado para os herdeiros.
              </p>
              <p className="mt-1">
                <strong>Avatar Digital (Clone):</strong> O conjunto preservado de memórias, matriz linguística real,
                modelo biométrico vocal e sabedoria biográfica configurados pelo Titular.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-1">2. Mecanismo da Chave de Custódia</h4>
              <p>
                2.1 A concessão da Chave opera como custódia de preservação. Uma vez ativada no momento sucessório, o
                histórico de memórias e gravações é preservado em estado íntegro para a família.
              </p>
              <p className="mt-1">
                2.2 O modelo biográfico opera estritamente sobre dados, relatos e áudios fornecidos pelo Titular, sem
                inventar fatos sobre a história familiar.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-1">3. Deveres e Autoridade do Guardião</h4>
              <p>
                3.1 O Guardião atua em boa-fé em prol do bem-estar dos herdeiros digitais e do cumprimento dos desejos do
                Titular.
              </p>
              <p className="mt-1">
                3.2 Cabe ao Guardião: acompanhar a liberação das memórias agendadas, gerenciar a autorização de
                familiares no WhatsApp/WebChat e zelar pela preservação da Árvore Genealógica.
              </p>
              <p className="mt-1">
                3.3 O Titular pode alterar ou revogar seu Guardião da Chave a qualquer momento diretamente pelo painel.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-1">4. Sigilo e Soberania dos Dados</h4>
              <p>
                O Minha Herança Digital compromete-se a manter arquivos de áudio, texto e mídia protegidos sob o acesso
                privado da conta, jamais comercializar dados biográficos familiares e permitir a exportação ou exclusão
                pelo Titular a qualquer momento.
              </p>
            </div>

            {acceptedAt && (
              <p className="text-xs text-emerald-500 font-medium pt-2">
                ✓ Termo aceito em {new Date(acceptedAt).toLocaleString('pt-BR')}.
              </p>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <label className="flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer select-none">
            <Checkbox
              checked={checked}
              onCheckedChange={(v) => setChecked(Boolean(v))}
            />
            <span>Li e aceito os termos do Guardião da Chave Minha Herança Digital</span>
          </label>
          <Button
            onClick={handleConfirm}
            disabled={!checked || saving}
            className="button-glow font-bold"
          >
            <ShieldCheck className="w-4 h-4 mr-2" />
            {saving ? 'Confirmando...' : 'Assinar e Confirmar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
