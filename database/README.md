# Database Guide

Ce projet utilise **MongoDB**.

## Collections principales

- `users`
  - parent
  - student
  - professor
  - admin

- `students`
  - informations de l'élève
  - parent lié
  - notes
  - paiement
  - taux de présence

- `sessions`
  - séances planifiées
  - matière
  - professeur
  - horaire

- `attendances`
  - présence et absence par séance

- `courses`
  - supports PDF / vidéo / lien

- `messages`
  - conversation privée parent <-> professeur liée à un élève

- `notifications`
  - alertes absence
  - alertes système
  - suggestion de soutien

## Où voir la logique

Les schémas MongoDB sont définis ici :

- `backend/src/models/User.js`
- `backend/src/models/Student.js`
- `backend/src/models/Course.js`
- `backend/src/models/Attendance.js`
- `backend/src/models/Message.js`
- `backend/src/models/Session.js`
- `backend/src/models/Notification.js`
