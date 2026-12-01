import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export interface OptionRow {
  id: string;
  nombre: string;
}

/** Directorio de clientes del CRM (único directorio activo de la empresa). */
export const clientsQuery = queryOptions({
  queryKey: ["common", "clients"],
  queryFn: async (): Promise<OptionRow[]> => {
    const { data, error } = await supabase
      .from("clientes")
      .select("id, razon_social")
      .is("deleted_at", null)
      .order("razon_social");
    if (error) throw error;
    return (data ?? []).map((c) => ({ id: String(c.id), nombre: c.razon_social }));
  },
});

/** Catálogo de aplicaciones del módulo Aplicaciones. */
export const applicationsQuery = queryOptions({
  queryKey: ["common", "applications"],
  queryFn: async (): Promise<OptionRow[]> => {
    const { data, error } = await supabase
      .from("aplicaciones")
      .select("id, nombre")
      .is("deleted_at", null)
      .order("nombre");
    if (error) throw error;
    return (data ?? []).map((a) => ({ id: String(a.id), nombre: a.nombre }));
  },
});

/** Personal de la empresa gestora (cuentas con membresía activa). */
export const staffQuery = queryOptions({
  queryKey: ["common", "staff"],
  queryFn: async (): Promise<OptionRow[]> => {
    const { data, error } = await supabase.rpc("personal_organizacion" as never);
    if (error) throw error;
    return ((data ?? []) as { id: string; nombre: string }[]).map((p) => ({ id: p.id, nombre: p.nombre }));
  },
});

export function toOptions(rows: OptionRow[]) {
  return rows.map((r) => ({ value: r.id, label: r.nombre }));
}
