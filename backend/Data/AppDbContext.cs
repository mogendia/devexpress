using DevExpressAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace DevExpressAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<SalesData> Sales => Set<SalesData>();
    public DbSet<TreeItem> TreeItems => Set<TreeItem>();
}
