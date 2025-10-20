const modalOverlay = document.getElementById('modalOverlay');

        function abrirModal() {
          modalOverlay.style.display = 'flex';
        }

        function fecharModal() {
          modalOverlay.style.display = 'none';
        }

        function confirmarExclusao() {
          alert("Conta excluída (aqui depois vai a lógica com JSON)");
          fecharModal();
        }

        function toggleSenha() {
          const senhaInput = document.getElementById('senha');
          const toggleIcon = document.querySelector('.toggle-senha i');

          if (senhaInput.type === 'password') {
            senhaInput.type = 'text';
            toggleIcon.className = 'fas fa-eye-slash';
          } else {
            senhaInput.type = 'password';
            toggleIcon.className = 'fas fa-eye';
          }
        }