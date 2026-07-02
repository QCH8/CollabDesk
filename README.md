\# CollabDesk Assistant

CollabDesk Assistant est un prototype d'assistant de support pour une équipe Outils Collaboratifs en DSI.
Le projet permet de collecter des demandes utilisateurs via Google Forms, de les centraliser dans Google Sheets, de générer un ticket de suivi, de qualifier automatiquement la demande, de calculer une priorité, de proposer une réponse utilisateur et de produire une analyse assistée par Gemini.

\## Contexte

Ce projet a été réalisé dans le cadre d'une candidature à une alternance orientée outils collaboratifs, automatisation, support applicatif et IA générative.
Il s'inspire de problématiques réelles d'une équipe DSI chargée d'administrer Google Workspace, Jira, Confluence, Miro, Canva, Klaxoon et des usages IA.



\## Fonctionnalités

\- Collecte des demandes via Google Forms

\- Suivi centralisé dans Google Sheets

\- Génération automatique d'un identifiant de ticket

\- Classification automatique de la demande

\- Calcul automatique de priorité

\- Génération d'une réponse utilisateur suggérée

\- Génération d'un prompt IA

\- Analyse de la demande avec l'API Gemini

\- Dashboard de pilotage dans Google Sheets

\- Indicateurs de suivi : volume total, demandes nouvelles, priorités P1/P2

\- Répartition des demandes par outil collaboratif

\- Suivi des dernières demandes reçues

\- Menu personnalisé dans Google Sheets



\## Dashboard



Le projet inclut un dashboard de pilotage généré automatiquement dans Google Sheets.



Il permet de visualiser rapidement :

\- le nombre total de demandes

\- le nombre de demandes nouvelles

\- le volume de demandes prioritaires P1/P2

\- la répartition des demandes par priorité

\- la répartition des demandes par outil collaboratif

\- les dernières demandes reçues avec leur ticket, outil, priorité, statut et catégorie

Ce dashboard donne une vue synthétique utile pour un responsable applicatif ou une équipe support souhaitant suivre l'activité et identifier les irritants récurrents.



\## Technologies

\- Google Forms

\- Google Sheets

\- Google Apps Script

\- JavaScript

\- API Gemini

\- Jira simulé



\## Structure du projet

&#x20; CollabDesk-Assistant/

&#x20; 	appsscript.json

&#x20; 	src/

&#x20;   		onFormSubmit.js

&#x09;	onOpen.js

&#x09;	updateDashboard.js

&#x09;	callGemini.js

&#x09;	testGemini.js

&#x09;	generateTicketId.js

&#x09;	classifyRequest.js

&#x09;	calculatePriority.js

&#x09;	generateSuggestedResponse.js

&#x09;	initializeRequestStatuses.js

&#x09;	normalizeText.js

&#x09;	capitalizeFirstLetter.js

&#x20; 	docs/

&#x20;   		synthese-projet.md



&#x20; 	screenshots/

&#x20;   		formulaire.png

&#x20;   		sheet-rempli.png

&#x20;   		analyse-gemini.png

&#x20;   		dashboard.png

\## Installation

\- Créer un Google Forms de demande support.

\- Lier le formulaire à un Google Sheets.

\- Ouvrir Extensions > Apps Script.

\- Importer les fichiers JavaScript du projet.

\- Ajouter la propriété de script GEMINI\_API\_KEY.

\- Ajouter le déclencheur onFormSubmit.

\- Envoyer une demande test depuis le formulaire.

\- Vérifier que les colonnes du Google Sheets sont automatiquement remplies.

\- Configuration Gemini

&#x20;    - La clé API Gemini doit être configurée dans les propriétés du script Apps Script.

&#x20;    - Nom de la propriété : GEMINI\_API\_KEY

&#x20;    - La clé API n'est pas incluse dans ce projet pour des raisons de sécurité.

\- Limites :

&#x20;    - L'intégration Jira est simulée dans cette version. Le projet génère un lien fictif de ticket Jira afin de démontrer le flux cible.

&#x20;    - Une évolution possible serait de connecter réellement le script à l'API Jira pour créer des tickets dans un projet Atlassian.



\## Évolutions possibles

\- Création réelle de tickets Jira via API

\- Notification automatique par Gmail ou Google Chat

\- Envoi de la réponse suggérée à l'utilisateurConnexion à une base de connaissances Confluence

\- Dashboard plus avancé

\- Gestion des statuts et des responsables

\- Journalisation des erreurs

