import BaseRepository from './BaseRepository.js';

class UserRepository extends BaseRepository {
  async getAll() {
    try {
      const results = await super.getAll('users', ['id', 'name', 'surname', 'email']);
      return results;
    } catch (error) {
      throw error;
    }
  }

  async getById(id) {
    try {
      const result = await super.getById('users', ['id', 'name', 'surname', 'email'], id);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async insertOne(valuesArray) {
    try {
      await super.insertOne(`users`, ['name', 'surname', 'email', `password`], valuesArray);
    } catch (error) {
      throw error;
    }
  }

  async updateOne(id, valuesArray) {
    try {
      // Definimos quais colunas o usuário pode editar
      const columns = ['name', 'surname', 'email'];
      return await super.updateOne('users', columns, valuesArray, id);
    } catch (error) {
      throw error;
    }
  }

  async deleteOne(id) {
    try {
      await super.deleteOne('users', id);
    } catch (error) {
      throw error;
    }
  }
}

export default UserRepository;
