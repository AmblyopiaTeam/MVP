# PATCHY Backend API

PATCHY is a .NET 8 Web API that provides backend services for the PATCHY application.

## Prerequisites

- .NET 8 SDK
- SQL Server Express with instance `SQLEXPRESS`

## Run the API

```powershell
cd /path/to/backend
dotnet restore
dotnet run --urls http://127.0.0.1:8080
```

API health check:

`http://127.0.0.1:8080/api/health`

## Configuration

- Database and JWT settings are configured in `appsettings.json`.
- The default SQL Server connection uses:

`server=.\SQLEXPRESS;Database=LazyEya`

Make sure to configure your database credentials and JWT settings before running the API.

## Project Structure

- `Controllers/` – API endpoints.
- `Data/` – Database context and seeding.
- `Models/` – Application entities and models.
- `Services/` – Backend services and background jobs.
- `Properties/` – Project launch settings.

## Technologies

- C# / .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server