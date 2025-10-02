Placez vous à la racine du projet et executez les commandes suivantes, qui vont :

- créer et démarrer la base de donnée postgres contenant les 2 DBs dinorpg et eternaltwin (ports 5432 et 5433 respectivement), ainsi qu'un utilitaire adminer accessible via http://localhost:8001/?pgsql=db-dinorpg&username=postgres&db=dinorpg&ns=public (attention, le serveur n'est pas localhost, mais db-dinorpg et db-eternaltwin respectivement)
- effectuer les migrations pour la DB de dinorpg
- effectuer les migrations pour la DB d'eternaltwin

```
sudo docker compose -f local/postgres/compose.yaml up -d
yarn db:sync:dev
cd Eternaltwin && yarn eternaltwin db check && yarn eternaltwin db sync && cd -
```

Puis changer dans eternaltwin.local.toml :

```
port = 5433
```
