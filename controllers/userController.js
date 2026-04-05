const pool = require("../config/db");

// GET semua users
const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id ASC");
    res.status(200).json({
      message: "Berhasil mengambil semua data users",
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan saat mengambil data users",
      error: error.message,
    });
  }
};

// GET user by ID
const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Berhasil mengambil data user",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan saat mengambil data user",
      error: error.message,
    });
  }
};

// POST buat user baru
const createUser = async (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({
      message: "Semua field wajib diisi: name, email, age",
    });
  }

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age],
    );

    res.status(201).json({
      message: "User berhasil ditambahkan",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan saat menambahkan user",
      error: error.message,
    });
  }
};

// PUT update user by ID
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({
      message: "Semua field wajib diisi: name, email, age",
    });
  }

  try {
    const checkUser = await pool.query("SELECT * FROM users WHERE id = $1", [
      id,
    ]);

    if (checkUser.rows.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    const result = await pool.query(
      "UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *",
      [name, email, age, id],
    );

    res.status(200).json({
      message: "User berhasil diupdate",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan saat mengupdate user",
      error: error.message,
    });
  }
};

// DELETE user by ID
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const checkUser = await pool.query("SELECT * FROM users WHERE id = $1", [
      id,
    ]);

    if (checkUser.rows.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    await pool.query("DELETE FROM users WHERE id = $1", [id]);

    res.status(200).json({
      message: "User berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: "Terjadi kesalahan saat menghapus user",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
