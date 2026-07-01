import { create, type StateCreator } from "zustand";

interface EmpresaState {
  nombre: string;
  telefono: string[];
  emails: string[];
  horario: string;
  direccion: string;
  maps: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  x: string;
  linkedin: string;
}

const storeEmpresa: StateCreator<EmpresaState> = () => ({
  nombre: "Atelier Tácito",
  telefono: ["+51 904 390 427"],
  emails: [
    "hola@ateliertacito.com",
    "contacto@ateliertacito.com",
    "juandres@ateliertacito.com",
  ],
  horario: "Lun - Vie 9am - 6pm",
  direccion:
    "Urb. Condominio Las Gardenias, Los Parques de Piura, Piura 20008",
  maps: "https://maps.app.goo.gl/o6ZSyN33dfW898bcA",
  whatsapp: "51904390427",
  facebook: "",
  instagram: "https://www.instagram.com/ateliertacito/",
  tiktok: "",
  youtube: "",
  x: "",
  linkedin:
    "https://www.linkedin.com/in/juan-andr%C3%A9s-c%C3%B3rdova-garc%C3%ADa-384465216/",
});

export const useEmpresa = create<EmpresaState>(storeEmpresa);
