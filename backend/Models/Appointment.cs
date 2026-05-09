namespace DevExpressAPI.Models;

public class Appointment
{
    public int Id { get; set; }
    public string Text { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public bool AllDay { get; set; }
    public string RecurrenceRule { get; set; } = string.Empty;
    public int? RecurrenceException { get; set; }
}
