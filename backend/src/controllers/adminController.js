const AdminService = require('../services/adminService');

exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await AdminService.getAll();
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getAdminById = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await AdminService.getById(id);
    if (!admin) {
      return res.status(404).json({ error: 'Admin non trouvé' });
    }
    res.json(admin);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.searchAdmins = async (req, res) => {
  try {
    const admins = await AdminService.search(req.query);
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const newAdmin = await AdminService.create(req.body);
    res.status(201).json(newAdmin);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await AdminService.update(id, req.body);
    res.json({ message: 'Admin modifié' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await AdminService.delete(id);
    res.json({ message: 'Admin supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};