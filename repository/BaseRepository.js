import pool from './db.js';

class BaseRepository {
  async getAll(table, colunArray) {
    try {
      const results = (await pool.query(`SELECT ${colunArray.join()} FROM ${table}`)).rows;
      return results;
    } catch (error) {
      throw error;
    }
  }

  async getById(table, colunArray, id) {
    try {
      const queryText = `SELECT ${colunArray.join()} FROM ${table} WHERE id=$1`;
      const result = (await pool.query(queryText, [id])).rows[0];
      return result;
    } catch (error) {
      throw error;
    }
  }

  async insertOne(table, colunArray, valuesArray) {
    const client = await pool.connect();
    try {
      const flagsString = colunArray.map((_, index) => `$${index + 1}`).join();

      const queryText = `INSERT INTO ${table} (${colunArray.join()}) VALUES (${flagsString})`;

      await client.query(`BEGIN TRANSACTION`);
      const result = await client.query(queryText, valuesArray);
      await client.query(`COMMIT`);

      return result.rows[0];
    } catch (error) {
      await client.query(`ROLLBACK`);
      throw error;
    } finally {
      client.release();
    }
  }

  async deleteOne(table, id) {
    const client = await pool.connect();
    try {
      const queryText = `DELETE FROM ${table} WHERE id = $1 RETURNING *;`;

      await client.query(`BEGIN TRANSACTION`);
      const result = await client.query(queryText, [id]);
      await client.query(`COMMIT`);

      return result.rows[0];
    } catch (error) {
      await client.query(`ROLLBACK`);
      throw error;
    } finally {
      client.release();
    }
  }

  async updateOne(table, colunArray, valuesArray, id) {
    const client = await pool.connect();
    try {
      const setClause = colunArray.map((col, index) => `${col}=$${index + 1}`).join(', ');

      const queryText = `UPDATE ${table} SET ${setClause} WHERE id=$${colunArray.length + 1} RETURNING *`;

      await client.query(`BEGIN TRANSACTION`);
      const result = await client.query(queryText, [...valuesArray, id]);
      await client.query(`COMMIT`);

      return result.rows[0];
    } catch (error) {
      await client.query(`ROLLBACK`);
      throw error;
    } finally {
      client.release();
    }
  }
}

export default BaseRepository;
