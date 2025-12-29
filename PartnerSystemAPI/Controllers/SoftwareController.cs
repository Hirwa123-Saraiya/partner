using Microsoft.AspNetCore.Mvc;
using PartnerSystemAPI.Data;
using PartnerSystemAPI.Models;

namespace PartnerSystemAPI.Controllers
{
    [ApiController]
    [Route("api/software")]
    public class SoftwareController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SoftwareController(AppDbContext context)
        {
            _context = context;
        }

        // ADMIN: ADD SOFTWARE
        [HttpPost("add")]
        public async Task<IActionResult> AddSoftware(Software software)
        {
            _context.Software.Add(software);
            await _context.SaveChangesAsync();
            return Ok(software);
        }

        // ALL ROLES: VIEW SOFTWARE
        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_context.Software.Where(s => s.IsActive));
        }
    }
}