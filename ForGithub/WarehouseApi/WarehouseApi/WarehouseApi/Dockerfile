FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY ["WarehouseApi.csproj", "./"]

RUN dotnet restore "WarehouseApi.csproj"

COPY . .

RUN dotnet publish "WarehouseApi.csproj" \
    -c Release \
    -o /app/publish \
    /p:UseAppHost=false



    
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Development

EXPOSE 8080

ENTRYPOINT ["dotnet", "WarehouseApi.dll"]