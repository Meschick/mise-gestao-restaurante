using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Mise.Infrastructure.Persistence;

namespace Mise.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, string connectionString)
    {
        services.AddDbContext<MiseDbContext>( options => 
        
            options.UseSqlServer(connectionString)

        );
        
        return services;
    }
}
