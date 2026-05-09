using DevExpressAPI.Data;
using DevExpressAPI.Models;
using DevExtreme.AspNet.Data;
using DevExtreme.AspNet.Data.ResponseModel;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DevExpressAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SalesController : ControllerBase
{
    private readonly AppDbContext _context;

    public SalesController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
    {
        return await DataSourceLoader.LoadAsync(_context.Sales, loadOptions);
    }

    // Monthly sales by category - for line/area charts
    [HttpGet("monthly")]
    public async Task<ActionResult> GetMonthlySales([FromQuery] int? year)
    {
        var query = _context.Sales.AsQueryable();
        if (year.HasValue) query = query.Where(s => s.Year == year.Value);

        var data = await query
            .GroupBy(s => new { s.Year, s.Month, s.Category })
            .Select(g => new
            {
                g.Key.Year,
                g.Key.Month,
                g.Key.Category,
                TotalAmount = g.Sum(s => s.Amount),
                TotalQuantity = g.Sum(s => s.Quantity)
            })
            .OrderBy(x => x.Year).ThenBy(x => x.Month)
            .ToListAsync();

        return Ok(data);
    }

    // Sales by category - for pie/doughnut charts
    [HttpGet("by-category")]
    public async Task<ActionResult> GetByCategory()
    {
        var data = await _context.Sales
            .GroupBy(s => s.Category)
            .Select(g => new
            {
                Category = g.Key,
                TotalAmount = g.Sum(s => s.Amount),
                TotalQuantity = g.Sum(s => s.Quantity)
            })
            .OrderByDescending(x => x.TotalAmount)
            .ToListAsync();

        return Ok(data);
    }

    // Sales by region - for bar charts
    [HttpGet("by-region")]
    public async Task<ActionResult> GetByRegion()
    {
        var data = await _context.Sales
            .GroupBy(s => s.Region)
            .Select(g => new
            {
                Region = g.Key,
                TotalAmount = g.Sum(s => s.Amount),
                TotalQuantity = g.Sum(s => s.Quantity)
            })
            .OrderByDescending(x => x.TotalAmount)
            .ToListAsync();

        return Ok(data);
    }

    // Yearly summary - for comparison charts
    [HttpGet("yearly")]
    public async Task<ActionResult> GetYearlySales()
    {
        var data = await _context.Sales
            .GroupBy(s => new { s.Year, s.Category })
            .Select(g => new
            {
                g.Key.Year,
                g.Key.Category,
                TotalAmount = g.Sum(s => s.Amount),
                TotalQuantity = g.Sum(s => s.Quantity)
            })
            .OrderBy(x => x.Year)
            .ToListAsync();

        return Ok(data);
    }
}
