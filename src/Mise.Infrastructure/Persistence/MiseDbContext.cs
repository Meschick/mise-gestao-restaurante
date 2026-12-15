using System;
using Microsoft.EntityFrameworkCore;

namespace Mise.Infrastructure.Persistence;

public class MiseDbContext : DbContext
{

    public MiseDbContext(DbContextOptions<MiseDbContext> options) : base(options)
    {
    }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(MiseDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
