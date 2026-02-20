// Script pour le menu mobile
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

//Selection des sections de la page à propos
document.addEventListener('DOMContentLoaded', function() {
      const select = document.getElementById('section');
      const sections = {
        a_propos: document.getElementById('histoire'),
        histoire: document.getElementById('histoire'),
        denomination: document.getElementById('denomination'),
        mission: document.getElementById('mission'),
        structure: document.getElementById('structure'),
        ca: document.getElementById('ca')
      };

      // Fonction pour afficher une section et masquer les autres
      function showSection(sectionId) {
        // Masquer toutes les sections
        Object.values(sections).forEach(section => {
          if (section) section.style.display = 'none';
        });
        // Afficher la section demandée si elle existe
        if (sections[sectionId]) {
          sections[sectionId].style.display = 'block';
        }
      }

      // Au chargement, on affiche la section "histoire" par défaut
      // (même si la première option est désactivée)
      showSection('histoire');

      // Lors du changement de sélection
      select.addEventListener('change', function() {
        const selectedValue = this.value;
        if (selectedValue) {
          showSection(selectedValue);
        }
      });
    });
