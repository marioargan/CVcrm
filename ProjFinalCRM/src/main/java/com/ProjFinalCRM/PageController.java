package com.ProjFinalCRM;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Controller
public class PageController implements WebMvcConfigurer {

	@GetMapping({ "/", "/login", "/login.html" })
	public String login() {
		return "userInteraction/login";
	}

	@PostMapping("/login")
	public String submitLogin() {
		return "redirect:/cv.html";
	}

	@GetMapping({ "/cv", "/cv.html" })
	public String cv() {
		return "cv/cv";
	}

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		registry.addResourceHandler("/userInteraction/**")
				.addResourceLocations("classpath:/templates/userInteraction/");
		registry.addResourceHandler("/cv/**")
				.addResourceLocations("classpath:/templates/cv/");
	}
}
