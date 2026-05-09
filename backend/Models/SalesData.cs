namespace DevExpressAPI.Models;

public class SalesData
{
    public int Id { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Product { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public int Quantity { get; set; }
    public int Year { get; set; }
    public int Month { get; set; }
    public string Region { get; set; } = string.Empty;
}
