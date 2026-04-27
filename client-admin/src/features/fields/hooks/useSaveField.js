import { useFieldsStore } from '../../users/store/adminStore.js';

export const useSaveField = () => {
  const createField = useFieldsStore((state) => state.createField);
  const updatedField = useFieldsStore((state) => state.updatedField);

  const saveField = async (data, fieldId = null) => {
    //objeto tipo formData, y creo las llaves especificas que deben de llevar (6)
    const formData = new FormData();

    formData.append('fieldName', data.fieldName);
    formData.append('description', data.description);
    formData.append('fieldType', data.fieldType);
    formData.append('pricePerHour', data.pricePerHour);
    formData.append('capacity', data.capacity);

    if (data.photo?.length > 0) {
      formData.append('photo', data.photo[0]);
    }

    if (fieldId) {
      //si tiene un valor nulo
      await updatedField(fieldId, formData);
    } else {
      await createField(formData);
    }
  };
  return { saveField };
};
