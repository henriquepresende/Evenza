package com.exemplo.app.repositories;

import com.exemplo.app.model.ChatEvento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ChatRepository extends JpaRepository<ChatEvento, Integer> {
    Optional<ChatEvento> findByEvento_IdEvent(Integer idEvent);
}
