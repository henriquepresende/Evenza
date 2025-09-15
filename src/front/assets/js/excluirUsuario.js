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