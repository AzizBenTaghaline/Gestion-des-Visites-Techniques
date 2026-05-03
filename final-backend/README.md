# Gestion des Visites Techniques - Backend

## Requirements
- Java 17
- Maven 3.9+ or the Maven Wrapper

## Run locally on Windows
From the project root:

```powershell
.\mvnw spring-boot:run
```

If you prefer using installed Maven:

```powershell
mvn spring-boot:run
```

## Default local setup
- Server: `http://localhost:8081`
- H2 console: `http://localhost:8081/h2-console`
- Default profile: H2 in-memory database

## Test data
The application seeds demo users and sample data at startup.

## Notes
- If port `8081` is busy, stop the process using it or change `server.port` in `src/main/resources/application.properties`.
- To use PostgreSQL, activate the `prod` profile and provide a reachable database.

