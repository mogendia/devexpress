using DevExpressAPI.Data;
using DevExpressAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DevExpressAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TreeController : ControllerBase
{
    private readonly AppDbContext _context;

    public TreeController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<List<TreeItem>>> Get()
    {
        return await _context.TreeItems.OrderBy(t => t.Id).ToListAsync();
    }

    [HttpGet("children/{parentId?}")]
    public async Task<ActionResult<List<TreeItem>>> GetChildren(int? parentId)
    {
        return await _context.TreeItems
            .Where(t => t.ParentId == parentId)
            .OrderBy(t => t.Text)
            .ToListAsync();
    }
}
