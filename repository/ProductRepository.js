import BaseRepository from './BaseRepository.js';

class ProductRepository extends BaseRepository {
  async getAll() {
    try {
      const results = await super.getAll('products', ['id', 'name', 'price_in_cents', 'size']);
      return results;
    } catch (error) {
      throw error;
    }
  }

  async getById(id) {
    try {
      const result = await super.getById('products', ['id', 'name', 'price_in_cents', 'size'], id);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async insertOne(valuesArray) {
    try {
      await super.insertOne(`products`, ['name', 'price_in_cents', 'size'], valuesArray);
    } catch (error) {
      throw error;
    }
  }

  async updateOne(id, valuesArray) {
    try {
      const columns = ['name', 'price_in_cents', 'size'];
      return await super.updateOne('products', columns, valuesArray, id);
    } catch (error) {
      throw error;
    }
  }

  async deleteOne(id) {
    try {
      await super.deleteOne('products', id);
    } catch (error) {
      throw error;
    }
  }
}

export default ProductRepository;
