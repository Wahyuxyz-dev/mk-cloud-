
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// =====================================
// 1. MENGAMBIL SEMUA DATA TASK
// =====================================
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        res.status(200).json(tasks);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
        res.status(500).json({
            message: "Gagal mengambil data task",
            error: error.message
        });
    }
};

// =====================================
// 2. MENGAMBIL DATA TASK BERDASARKAN ID
// =====================================
exports.getTaskById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID task tidak valid"
            });
        }

        const task = await prisma.task.findUnique({
            where: { id: id }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        console.error("Gagal mengambil task:", error);
        res.status(500).json({
            message: "Gagal mengambil task",
            error: error.message
        });
    }
};

// =====================================
// 3. MENAMBAHKAN DATA TASK
// =====================================
exports.createTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: {
                title: title.trim(),
                description: description || null,
                completed: completed ?? false
            }
        });

        res.status(201).json({
            message: "Task berhasil dibuat",
            data: task
        });
    } catch (error) {
        console.error("Gagal membuat task:", error);
        res.status(500).json({
            message: "Gagal membuat task",
            error: error.message
        });
    }
};

// =====================================
// 4. MENGUPDATE DATA TASK
// =====================================
exports.updateTask = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { title, description, completed } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID task tidak valid"
            });
        }

        if (title !== undefined && !title.trim()) {
            return res.status(400).json({
                message: "Title tidak boleh kosong"
            });
        }

        const task = await prisma.task.update({
            where: { id: id },
            data: {
                ...(title !== undefined && { title: title.trim() }),
                ...(description !== undefined && { description }),
                ...(completed !== undefined && { completed })
            }
        });

        res.status(200).json({
            message: "Task berhasil diupdate",
            data: task
        });
    } catch (error) {
        console.error("Update gagal:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal mengupdate task",
            error: error.message
        });
    }
};

// =====================================
// 5. MENGHAPUS DATA TASK
// =====================================
exports.deleteTask = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID task tidak valid"
            });
        }

        const task = await prisma.task.delete({
            where: { id: id }
        });

        res.status(200).json({
            message: "Task berhasil dihapus",
            data: task
        });
    } catch (error) {
        console.error("Delete gagal:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({
            message: "Gagal menghapus task",
            error: error.message
        });
    }
};
