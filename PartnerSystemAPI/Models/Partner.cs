namespace PartnerSystemAPI.Models
{
    public class Partner
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;
        public string Role { get; set; } = null!;

        public int? ParentUserId { get; set; }
        public bool IsBlocked { get; set; } = true;

        public decimal? CommissionRate { get; set; }= 0;
        public DateTime CreatedAt { get; set; }
    }
}