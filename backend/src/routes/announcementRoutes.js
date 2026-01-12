const express = require('express');
const router = express.Router();
const {
    getAllAnnouncements,
    getAnnouncementById,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
} = require('../controllers/announcementController');

router.route('/').get(getAllAnnouncements).post(createAnnouncement);

router
    .route('/:id')
    .get(getAnnouncementById)
    .put(updateAnnouncement)
    .delete(deleteAnnouncement);

module.exports = router;
