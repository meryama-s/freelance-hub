import { Router } from 'express';
import authModule from '#@/modules/auth/index.js';
import projectsModule from '#@/modules/project/index.js';

const router = Router();

router.use('/auth', authModule);
router.use('/projects', projectsModule);


router.get('/events', (req, res) => {
  res.render('events', { title: 'Events', message: 'List of events coming soon!' });
});

export default router;
