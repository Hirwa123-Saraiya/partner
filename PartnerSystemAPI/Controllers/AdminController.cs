using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using PartnerSystemAPI.Data;
using PartnerSystemAPI.Models;

namespace PartnerSystemAPI.Controllers
{
    [Authorize(Roles = "Admin")]
    [ApiController]
    [Route("api/admin")]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        // ===============================
        // ADD PARTNER
        // ===============================
        [HttpPost("add-partner")]
        public async Task<IActionResult> AddPartner([FromBody] Partner partner)
        {
            // HARD VALIDATION (NO MODELSTATE DRAMA)
            if (string.IsNullOrEmpty(partner.Name) ||
                string.IsNullOrEmpty(partner.Email) ||
                string.IsNullOrEmpty(partner.PasswordHash))
            {
                return BadRequest("Name, Email, Password required");
            }

            if (await _context.Partners.AnyAsync(p => p.Email == partner.Email))
            {
                return BadRequest("Partner already exists");
            }

            partner.PasswordHash = BCrypt.Net.BCrypt.HashPassword(partner.PasswordHash);
            partner.Role = "Partner";
            partner.IsBlocked = false;
            partner.CreatedAt = DateTime.UtcNow;

            // ✅ COMMISSION ENABLED (FOR NOW)
            partner.CommissionRate = partner.CommissionRate >= 0
                ? partner.CommissionRate
                : 0;

            _context.Partners.Add(partner);
            await _context.SaveChangesAsync();

            return Ok("Partner added successfully");
        }

        // ===============================
        // GET PARTNERS UNDER ADMIN
        // ===============================
        [HttpGet("partners/{adminId}")]
        public async Task<IActionResult> GetPartners(int adminId)
        {
            var partners = await _context.Partners
                .Where(p => p.Role == "Partner" && p.ParentUserId == adminId)
                .ToListAsync();

            return Ok(partners);
        }

        // ===============================
        // GET SELLERS UNDER PARTNER
        // ===============================
        [HttpGet("sellers/{partnerId}")]
        public async Task<IActionResult> GetSellers(int partnerId)
        {
            var sellers = await _context.Partners
                .Where(p => p.Role == "Seller" && p.ParentUserId == partnerId)
                .ToListAsync();

            return Ok(sellers);
        }

        // ===============================
        // CALCULATE COMMISSION (SELLERS)
        // ===============================
        [HttpGet("commission/{partnerId}")]
        public async Task<IActionResult> CalculateCommission(int partnerId)
        {
            var totalCommission = await _context.Partners
                .Where(p => p.Role == "Seller" && p.ParentUserId == partnerId)
                .SumAsync(p => p.CommissionRate);

            return Ok(new
            {
                PartnerId = partnerId,
                TotalCommission = totalCommission
            });
        }
    }
}