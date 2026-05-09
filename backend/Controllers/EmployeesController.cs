using DevExpressAPI.Data;
using DevExpressAPI.Models;
using DevExtreme.AspNet.Data;
using DevExtreme.AspNet.Data.ResponseModel;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DevExpressAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    private readonly AppDbContext _context;

    public EmployeesController(AppDbContext context) => _context = context;

    // GET api/employees
    // Supports DevExtreme data operations (filtering, sorting, paging, grouping)
    [HttpGet]
    public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
    {
        return await DataSourceLoader.LoadAsync(_context.Employees, loadOptions);
    }

    // GET api/employees/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Employee>> Get(int id)
    {
        var employee = await _context.Employees.FindAsync(id);
        return employee is null ? NotFound() : Ok(employee);
    }

    // POST api/employees
    [HttpPost]
    public async Task<ActionResult<Employee>> Post([FromForm] string values)
    {
        var employee = new Employee();
        JsonPopulateObject(values, employee);
        _context.Employees.Add(employee);
        await _context.SaveChangesAsync();
        return Ok(employee);
    }

    // PUT api/employees/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Put(int id, [FromForm] string values)
    {
        var employee = await _context.Employees.FindAsync(id);
        if (employee is null) return NotFound();
        JsonPopulateObject(values, employee);
        await _context.SaveChangesAsync();
        return Ok(employee);
    }

    // DELETE api/employees/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var employee = await _context.Employees.FindAsync(id);
        if (employee is null) return NotFound();
        _context.Employees.Remove(employee);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // GET api/employees/lookup/departments
    [HttpGet("lookup/departments")]
    public async Task<ActionResult> GetDepartments()
    {
        var departments = await _context.Employees
            .Select(e => e.Department)
            .Distinct()
            .OrderBy(d => d)
            .ToListAsync();
        return Ok(departments);
    }

    // GET api/employees/lookup/positions
    [HttpGet("lookup/positions")]
    public async Task<ActionResult> GetPositions()
    {
        var positions = await _context.Employees
            .Select(e => e.Position)
            .Distinct()
            .OrderBy(p => p)
            .ToListAsync();
        return Ok(positions);
    }

    private static void JsonPopulateObject(string json, Employee target)
    {
        var values = System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, System.Text.Json.JsonElement>>(json);
        if (values is null) return;

        foreach (var (key, value) in values)
        {
            switch (key.ToLower())
            {
                case "firstname": target.FirstName = value.GetString() ?? ""; break;
                case "lastname": target.LastName = value.GetString() ?? ""; break;
                case "email": target.Email = value.GetString() ?? ""; break;
                case "phone": target.Phone = value.GetString() ?? ""; break;
                case "department": target.Department = value.GetString() ?? ""; break;
                case "position": target.Position = value.GetString() ?? ""; break;
                case "hiredate": target.HireDate = value.GetDateTime(); break;
                case "salary": target.Salary = value.GetDecimal(); break;
                case "isactive": target.IsActive = value.GetBoolean(); break;
                case "city": target.City = value.GetString() ?? ""; break;
                case "country": target.Country = value.GetString() ?? ""; break;
            }
        }
    }
}
