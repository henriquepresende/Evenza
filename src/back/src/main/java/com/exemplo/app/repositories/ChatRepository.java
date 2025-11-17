package com.exemplo.app.repositories;

import com.exemplo.app.model.ChatEvento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatRepository extends JpaRepository<ChatEvento, Integer> {

}
