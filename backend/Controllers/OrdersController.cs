using DevExpressAPI.Data;
using DevExpressAPI.Models;
using DevExtreme.AspNet.Data;
using DevExtreme.AspNet.Data.ResponseModel;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DevExpressAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrdersController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
    {
        return await DataSourceLoader.LoadAsync(_context.Orders, loadOptions);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Order>> Get(int id)
    {
        var order = await _context.Orders.FindAsync(id);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPost]
    public async Task<ActionResult<Order>> Post([FromForm] string values)
    {
        var order = new Order();
        JsonPopulateObject(values, order);
        _context.Orders.Add(order);
        await _context.SaveChangesAsync();
        return Ok(order);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Put(int id, [FromForm] string values)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order is null) return NotFound();
        JsonPopulateObject(values, order);
        await _context.SaveChangesAsync();
        return Ok(order);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order is null) return NotFound();
        _context.Orders.Remove(order);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // GET api/orders/summary - Sales summary for charts
    [HttpGet("summary")]
    public async Task<ActionResult> GetSummary()
    {
        var summary = await _context.Orders
            .GroupBy(o => o.Status)
            .Select(g => new { Status = g.Key, Count = g.Count(), Total = g.Sum(o => o.TotalAmount) })
            .ToListAsync();
        return Ok(summary);
    }

    private static void JsonPopulateObject(string json, Order target)
    {
        var values = System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, System.Text.Json.JsonElement>>(json);
        if (values is null) return;

        foreach (var (key, value) in values)
        {
            switch (key.ToLower())
            {
                case "customername": target.CustomerName = value.GetString() ?? ""; break;
                case "orderdate": target.OrderDate = value.GetDateTime(); break;
                case "shipdate": target.ShipDate = value.ValueKind == System.Text.Json.JsonValueKind.Null ? null : value.GetDateTime(); break;
                case "status": target.Status = value.GetString() ?? ""; break;
                case "totalamount": target.TotalAmount = value.GetDecimal(); break;
                case "shipcity": target.ShipCity = value.GetString() ?? ""; break;
                case "shipcountry": target.ShipCountry = value.GetString() ?? ""; break;
                case "productname": target.ProductName = value.GetString() ?? ""; break;
                case "quantity": target.Quantity = value.GetInt32(); break;
                case "unitprice": target.UnitPrice = value.GetDecimal(); break;
            }
        }
    }
}
