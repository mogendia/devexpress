namespace DevExpressAPI.Models;

public class TreeItem
{
    public int Id { get; set; }
    public int? ParentId { get; set; }
    public string Text { get; set; } = string.Empty;
    public bool Expanded { get; set; }
    public bool HasItems { get; set; }
    public string Icon { get; set; } = string.Empty;
}
