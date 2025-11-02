import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const socialLinks = [
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    url: 'https://github.com/Armannoyada',
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/armaan-noyada-92943023b/',
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    url: 'mailto:armannoyada9@gmail.com',
  },
];

export function SocialIcons() {
  return (
    <div className="flex items-center justify-center gap-4">
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="
              p-3 rounded-lg backdrop-blur-md border shadow-glass
              bg-white/30 dark:bg-gray-800/30
              border-white/40 dark:border-gray-700/40
              text-text-main dark:text-gray-200
              hover:text-primary dark:hover:text-primary
              hover:bg-white/40 dark:hover:bg-gray-800/40
              transition-all duration-200
            "
            aria-label={social.label}
          >
            <Icon size={24} />
          </motion.a>
        );
      })}
    </div>
  );
}
