import { create } from "zustand";
import {
    getFields as getFieldsRequest,
    createField as createFieldRequest,
    updateField as updateFieldRequest,
    deleteField as deleteFieldRquest

} from "../../../shared/apis";
import { get } from "react-hook-form";


export const useFieldsStore = create((set, get) =>({
    //elementos, llaves, key que se almacenan en el store
    fields: [],
    loading: false,
    error: null,

    //crear la funcion del store que va a consumir el service - async porque debemos de esprar la respuesta del servicio
    getFields: async () =>{
        try {
            set({loading: true, error: null})

            const response = await getFieldsRequest();

            set({
                fields: response.data.data,
                loading: false,
            })

        } catch (err) {
            set({
                error: err.response?.data?.message || "Error al listar las canchas",
                loading: false
            })
        }
    },

    //funcion de CREATE
    createField: async (formData) =>{
        try {
            set({loading: true, error: null})

            const response = await createFieldRequest(formData);

            set({
                fields: [response.data.data, ...get().getFields()],
                loading: false,
            })

        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al intentar crear una cancha",
            })
        }
    },

    //Actualizar
    updateField: async (id, formData) =>{
        try {
            set({loading: true, error: null});
            const response = await updateFieldRequest(id, formData);
            set({
                fields: get().fields.map((field)=>
                    field._id === id ? response.data.data : field,
                ),
                loading: false,
            })
        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al intentar actualizar una cancha",
            })
        }
    },

    //eliminar
    deleteField: async (id) =>{
        try {

            set({loading: true, error: null});
            await deleteFieldRquest(id);
            set({
                fields: get().fields.filter((field) => field._id !== id),
                loading: false,
            })

        } catch (err) {
            set({
                loading: false,
                error: err.response?.data?.message || "Error al intentar eliminar una cancha",
            })
        }
    }

}))

