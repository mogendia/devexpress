using DevExpressAPI.Data;
using DevExpressAPI.Models;
using DevExtreme.AspNet.Data;
using DevExtreme.AspNet.Data.ResponseModel;
using Microsoft.AspNetCore.Mvc;

namespace DevExpressAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppointmentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public AppointmentsController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<LoadResult> Get([FromQuery] DataSourceLoadOptionsBase loadOptions)
    {
        return await DataSourceLoader.LoadAsync(_context.Appointments, loadOptions);
    }

    [HttpPost]
    public async Task<ActionResult<Appointment>> Post([FromForm] string values)
    {
        var appointment = new Appointment();
        JsonPopulateObject(values, appointment);
        _context.Appointments.Add(appointment);
        await _context.SaveChangesAsync();
        return Ok(appointment);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Put(int id, [FromForm] string values)
    {
        var appointment = await _context.Appointments.FindAsync(id);
        if (appointment is null) return NotFound();
        JsonPopulateObject(values, appointment);
        await _context.SaveChangesAsync();
        return Ok(appointment);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var appointment = await _context.Appointments.FindAsync(id);
        if (appointment is null) return NotFound();
        _context.Appointments.Remove(appointment);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    private static void JsonPopulateObject(string json, Appointment target)
    {
        var values = System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, System.Text.Json.JsonElement>>(json);
        if (values is null) return;

        foreach (var (key, value) in values)
        {
            switch (key.ToLower())
            {
                case "text": target.Text = value.GetString() ?? ""; break;
                case "description": target.Description = value.GetString() ?? ""; break;
                case "startdate": target.StartDate = value.GetDateTime(); break;
                case "enddate": target.EndDate = value.GetDateTime(); break;
                case "allday": target.AllDay = value.GetBoolean(); break;
                case "recurrencerule": target.RecurrenceRule = value.GetString() ?? ""; break;
            }
        }
    }
}
