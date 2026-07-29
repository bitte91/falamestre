'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { X, UserPlus, Phone, MapPin, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const NewClientModal: React.FC = () => {
  const { activeModal, closeModal, addClient, updateClient } = useApp();

  // If there's data in activeModal.data, we're editing
  const isEditing = activeModal.type === 'client' && activeModal.data;
  const clientData = activeModal.data;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing && clientData) {
      setName(clientData.name || '');
      setPhone(clientData.phone || '');
      setWhatsapp(clientData.whatsapp || '');
      setAddress(clientData.address || '');
      setNotes(clientData.notes || '');
    } else {
      setName('');
      setPhone('');
      setWhatsapp('');
      setAddress('');
      setNotes('');
    }
    setError('');
  }, [isEditing, clientData]);

  if (activeModal.type !== 'client') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Strict Validation
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('O nome do cliente é obrigatório.');
      return;
    }
    if (trimmedName.length < 3) {
      setError('O nome deve ter pelo menos 3 caracteres.');
      return;
    }

    // Check for junk data (e.g. "484 igjkb" might slip through length, but let's at least enforce letters)
    // Actually, simple regex to ensure at least some letters
    if (!/[a-zA-ZÀ-ÿ]/.test(trimmedName)) {
      setError('O nome deve conter letras.');
      return;
    }

    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      setError('O telefone é obrigatório.');
      return;
    }

    const formattedPhone = trimmedPhone;
    const formattedWa = (whatsapp || trimmedPhone).replace(/\D/g, '');

    const finalData = {
      name: trimmedName,
      phone: formattedPhone,
      whatsapp: formattedWa.startsWith('55') || formattedWa.length === 0 ? formattedWa : `55${formattedWa}`,
      address: address.trim() || 'Endereço não informado',
      notes: notes.trim(),
    };

    if (isEditing && clientData) {
      updateClient(clientData.id, finalData);
    } else {
      addClient(finalData);
    }

    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="bg-saas-cards w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-saas-background">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-saas-accent/20 text-saas-accent flex items-center justify-center">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-xl text-saas-primary">
                {isEditing ? 'Editar Cliente' : 'Cadastrar Novo Cliente'}
              </h2>
              <p className="text-sm text-saas-text font-medium mt-1">
                {isEditing ? 'Atualize as informações do cliente' : 'Mantenha sua base de contatos sempre atualizada'}
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="w-10 h-10 rounded-xl text-slate-400 hover:text-saas-primary hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-sm font-bold border border-rose-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Nome do Cliente *
            </label>
            <input
              type="text"
              placeholder="Ex: Carlos Eduardo Oliveira"
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3.5 transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
                Telefone *
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="(11) 99123-4567"
                  value={phone}
                  onChange={e => {
                    setPhone(e.target.value);
                    if (!whatsapp) setWhatsapp(e.target.value);
                    setError('');
                  }}
                  className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3.5 pl-12 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
                WhatsApp
              </label>
              <div className="relative">
                <svg className="absolute left-4 top-3.5 w-5 h-5 text-saas-accent" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                <input
                  type="text"
                  placeholder="(11) 99123-4567"
                  value={whatsapp}
                  onChange={e => setWhatsapp(e.target.value)}
                  className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3.5 pl-12 transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Endereço Completo
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Ex: Rua das Flores, 142, Ap. 54 - SP"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3.5 pl-12 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Observações
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <textarea
                placeholder="Preferências, indicações, tipo de imóvel..."
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3.5 pl-12 transition-all"
              />
            </div>
          </div>

          <div className="pt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 sm:gap-4 border-t border-slate-100">
            <button
              type="button"
              onClick={closeModal}
              className="w-full sm:w-auto px-6 py-3.5 sm:py-3 text-sm font-bold text-saas-text hover:text-saas-primary hover:bg-slate-100 rounded-xl transition-colors min-h-[48px]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-3 text-sm font-bold text-white bg-saas-primary hover:bg-slate-800 rounded-xl shadow-soft transition-all transform hover:-translate-y-0.5 min-h-[48px]"
            >
              {isEditing ? 'Salvar Alterações' : 'Salvar Cliente'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
