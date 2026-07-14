using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace FichaPeluqueriaAPI.Migrations
{
    /// <inheritdoc />
    public partial class TrabajoMateriales : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "TrabajosMateriales",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ClientasId = table.Column<int>(type: "int", nullable: false),
                    TrabajosId = table.Column<int>(type: "int", nullable: false),
                    MaterialesId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TrabajosMateriales", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TrabajosMateriales_Clientas_ClientasId",
                        column: x => x.ClientasId,
                        principalTable: "Clientas",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TrabajosMateriales_Materiales_MaterialesId",
                        column: x => x.MaterialesId,
                        principalTable: "Materiales",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TrabajosMateriales_Trabajos_TrabajosId",
                        column: x => x.TrabajosId,
                        principalTable: "Trabajos",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_TrabajosMateriales_ClientasId",
                table: "TrabajosMateriales",
                column: "ClientasId");

            migrationBuilder.CreateIndex(
                name: "IX_TrabajosMateriales_MaterialesId",
                table: "TrabajosMateriales",
                column: "MaterialesId");

            migrationBuilder.CreateIndex(
                name: "IX_TrabajosMateriales_TrabajosId",
                table: "TrabajosMateriales",
                column: "TrabajosId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TrabajosMateriales");
        }
    }
}
