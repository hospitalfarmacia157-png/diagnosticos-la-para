const supabase = require('../db/config');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { nombre, apellido, dni, email, telefono, password, rol } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    const { data, error } = await supabase
      .from('usuarios')
      .insert([{ nombre, apellido, dni, email, telefono, password: hashedPassword, rol }])
      .select();
    if (error) throw error;
    return data[0];
  }

  static async findByDni(dni) {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('dni', dni)
      .single();
    if (error) throw error;
    return data;
  }

  static async findAllPatients() {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('rol', 'paciente');
    if (error) throw error;
    return data;
  }
}

module.exports = User;