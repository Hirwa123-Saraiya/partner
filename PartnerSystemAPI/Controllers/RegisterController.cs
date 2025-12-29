using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using PartnerSystemAPI.Data;
using PartnerSystemAPI.Models;

namespace PartnerSystemAPI.Controllers
{
    [AllowAnonymous]
    [ApiController]
    [Route("api/register")]
    public class RegisterController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RegisterController(AppDbContext context)
        {
            _context = context;
        }

        // ===============================
        // ADMIN REGISTRATION
        // ===============================
        [HttpPost("admin")]
        public async Task<IActionResult> RegisterAdmin(Partner admin)
        {
            if (admin.Role != "Admin")
                return BadRequest("Role must be Admin");

            if (await _context.Partners.AnyAsync(p => p.Email == admin.Email))
                return BadRequest("Email already exists");

            admin.PasswordHash = BCrypt.Net.BCrypt.HashPassword(admin.PasswordHash);
            admin.IsBlocked = false;
            admin.ParentUserId = null;
            admin.CreatedAt = DateTime.UtcNow;

            _context.Partners.Add(admin);
            await _context.SaveChangesAsync();

            return Ok(admin);
        }

        // ===============================
        // PARTNER REGISTRATION (UNDER ADMIN)
        // ===============================
        [HttpPost("partner")]
        public async Task<IActionResult> RegisterPartner(Partner partner)
        {
            if (partner.Role != "Partner")
                return BadRequest("Role must be Partner");

            bool adminExists = await _context.Partners.AnyAsync(p =>
                p.Id == partner.ParentUserId && p.Role == "Admin");

            if (!adminExists)
                return BadRequest("Invalid Admin");

            if (await _context.Partners.AnyAsync(p => p.Email == partner.Email))
                return BadRequest("Partner already exists");

            partner.PasswordHash = BCrypt.Net.BCrypt.HashPassword(partner.PasswordHash);
            partner.IsBlocked = false;
            partner.CreatedAt = DateTime.UtcNow;

            _context.Partners.Add(partner);
            await _context.SaveChangesAsync();

            return Ok(partner);
        }

        // ===============================
        // GET ADMINS
        // ===============================
        [HttpGet("admins")]
        public async Task<IActionResult> GetAdmins()
        {
            var admins = await _context.Partners
                .Where(p => p.Role == "Admin")
                .Select(a => new
                {
                    a.Id,
                    a.Name,
                    a.Email
                })
                .ToListAsync();

            return Ok(admins);
        }
    }
}