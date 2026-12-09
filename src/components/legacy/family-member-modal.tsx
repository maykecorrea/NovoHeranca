"use client";

import { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Loader2, UserPlus } from 'lucide-react';
import type { FamilyMember, LegacyAISettings } from '@/lib/types';

const RELATIONSHIPS = [
  'Pai',
  'Mãe',
  'Avô',
  'Avó',
  'Bisavô',
  'Bisavó',
  'Cônjuge / Amor',
  'Filho',
  'Filha',
  'Irmão',
  'Irmã',
  'Tio',
  'Tia',
  'Primo(a)',
  'Sobrinho(a)',
  'Neto(a)',
  'Sogro(a)',
  'Padrinho / Madrinha',
  'Amigo(a) Querido(a)',
  'Outro',
];

interface FamilyMemberModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingMember?: FamilyMember | null;
  settings?: LegacyAISettings;
  onUploadPhoto: (file: File) => Promise<string>;
  onSave: (member: Partial<FamilyMember> & { name: string; relationship: string }) => Promise<void>;
}

export function FamilyMemberModal({
  open,
  onOpenChange,
  editingMember = null,
  settings,
  onUploadPhoto,
  onSave,
}: FamilyMemberModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [relationship, setRelationship] = useState('Pai');
  const [customRelationship, setCustomRelationship] = useState('');
  const [whyTheyMatter, setWhyTheyMatter] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingMember) {
      setName(editingMember.name || '');
      setAge(String(editingMember.age || ''));
      const isPreset = RELATIONSHIPS.includes(editingMember.relationship);
      setRelationship(isPreset ? editingMember.relationship : 'Outro');
      setCustomRelationship(isPreset ? '' : editingMember.relationship || '');
      setWhyTheyMatter(editingMember.whyTheyMatter || '');
      setContactInfo(editingMember.contactInfo || '');
      setAvatarUrl(editingMember.avatarUrl || '');
      setPhotoPreview(editingMember.avatarUrl || '');
      setPhotoFile(null);
    } else {
      setName('');
      setAge('');
      setRelationship('Pai');
      setCustomRelationship('');
      setWhyTheyMatter('');
      setContactInfo('');
      setAvatarUrl('');
      setPhotoPreview('');
      setPhotoFile(null);
    }
  }, [editingMember, open]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      let finalAvatar = avatarUrl;
      if (photoFile) {
        finalAvatar = await onUploadPhoto(photoFile);
      }

      const finalRelation =
        relationship === 'Outro' && customRelationship.trim()
          ? customRelationship.trim()
          : relationship;

      let poeticSummary = editingMember?.poeticSummary || '';
      if (whyTheyMatter.trim() && whyTheyMatter.trim() !== editingMember?.whyTheyMatter) {
        try {
          const res = await fetch('/api/legacy/reflect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: whyTheyMatter.trim(),
              personName: name.trim(),
              relationship: finalRelation,
              settings,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data.reflection) poeticSummary = data.reflection;
          }
        } catch {
          // Non-blocking
        }
      }

      await onSave({
        id: editingMember?.id,
        name: name.trim(),
        age: age.trim(),
        relationship: finalRelation,
        whyTheyMatter: whyTheyMatter.trim(),
        contactInfo: contactInfo.trim(),
        avatarUrl: finalAvatar,
        poeticSummary: poeticSummary || whyTheyMatter.trim(),
      });

      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <UserPlus className="w-5 h-5 text-primary" />
            {editingMember ? 'Editar Familiar' : 'Adicionar Familiar à Árvore & Círculo'}
          </DialogTitle>
          <DialogDescription>
            Esta pessoa aparecerá automaticamente na sua Árvore Genealógica 3D, no Fio da Vida e no Círculo Familiar.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-4 p-3 rounded-xl bg-muted/40 border border-border">
            <div className="relative">
              <Avatar className="w-16 h-16 border-2 border-primary/50">
                <AvatarImage src={photoPreview || undefined} />
                <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">
                  {name ? name.slice(0, 2).toUpperCase() : 'FD'}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </div>
            <div className="text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Foto do Familiar (Opcional)</p>
              <p>Usada no retrato da Árvore Genealógica 3D e na linha do tempo.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="fam-name">Nome Completo / Carinhoso *</Label>
              <Input
                id="fam-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Vô Antônio, Mãe Helena..."
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fam-age">Idade</Label>
              <Input
                id="fam-age"
                type="number"
                min={0}
                max={130}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Ex: 68"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Grau de Parentesco *</Label>
              <Select value={relationship} onValueChange={setRelationship}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {RELATIONSHIPS.map((rel) => (
                    <SelectItem key={rel} value={rel}>
                      {rel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fam-contact">WhatsApp ou E-mail</Label>
              <Input
                id="fam-contact"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="+55 11 99999-9999 ou email"
              />
            </div>
          </div>

          {relationship === 'Outro' && (
            <div className="space-y-1.5">
              <Label htmlFor="fam-custom-rel">Qual é o grau de parentesco?</Label>
              <Input
                id="fam-custom-rel"
                value={customRelationship}
                onChange={(e) => setCustomRelationship(e.target.value)}
                placeholder="Ex: Tataravô, Madrasta, Mentor..."
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="fam-why">Por que essa pessoa é importante na sua história?</Label>
            <Textarea
              id="fam-why"
              rows={3}
              value={whyTheyMatter}
              onChange={(e) => setWhyTheyMatter(e.target.value)}
              placeholder="Escreva uma memória, valor ou vínculo marcante com esta pessoa..."
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saving || !name.trim()} className="button-glow font-bold">
              {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {editingMember ? 'Salvar Alterações' : 'Adicionar à Família'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
