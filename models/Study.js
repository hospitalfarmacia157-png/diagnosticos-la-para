const supabase = require('../db/config');

class Study {
  static async create(studyData) {
    const { paciente_dni, tipo_estudio, fecha, informe_pdf_url, imagenes_urls, comentarios } = studyData;
    const { data, error } = await supabase
      .from('estudios')
      .insert([{ paciente_dni, tipo_estudio, fecha, informe_pdf_url, imagenes_urls, comentarios }])
      .select();
    if (error) throw error;
    return data[0];
  }

  static async findByPatientDni(dni) {
    const { data, error } = await supabase
      .from('estudios')
      .select('*')
      .eq('paciente_dni', dni);
    if (error) throw error;
    return data;
  }

  static async findAll() {
    const { data, error } = await supabase
      .from('estudios')
      .select('*');
    if (error) throw error;
    return data;
  }

  static async update(id, updateData) {
    const { data, error } = await supabase
      .from('estudios')
      .update(updateData)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data[0];
  }

  static async delete(id) {
    const { error } = await supabase
      .from('estudios')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
}

module.exports = Study;