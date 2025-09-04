import React from 'react';
import { Box, Typography, Card, CardMedia, Chip, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const BlogPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample blog post data - in real app, this would come from API
  const blogPosts = [
    {
      id: 1,
      title: "Title of the post",
      image: "https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp",
      publishedBy: "John Doe",
      date: "December 15, 2023",
      topic: "Technology",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    },
    {
      id: 2,
      title: "Another Blog Post",
      image: "https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp",
      publishedBy: "Jane Smith",
      date: "December 16, 2023",
      topic: "Lifestyle",
      description: "Another detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
      id: 3,
      title: "Third Blog Post",
      image: "https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp",
      publishedBy: "Mike Johnson",
      date: "December 17, 2023",
      topic: "Travel",
      description: "Third detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    },
    {
      id: 4,
      title: "Fourth Blog Post",
      image: "https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp",
      publishedBy: "Sarah Wilson",
      date: "December 18, 2023",
      topic: "Health",
      description: "Fourth detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  ];

  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return <Typography variant="h6">Post not found</Typography>;
  }

  return (
    <Box sx={{ 
      backgroundColor: '#f4f4f4', 
      minHeight: '100vh',
      padding: { xs: '20px', md: '40px' }
    }}>
      <Card sx={{ 
        maxWidth: 800, 
        margin: '0 auto',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        borderRadius: '12px',
        overflow: 'hidden'
      }}>
        <CardMedia
          component="img"
          height="400"
          image={post.image}
          alt={post.title}
          sx={{ objectFit: 'cover' }}
        />
        
        <Box sx={{ padding: { xs: '20px', md: '40px' } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            <Chip label={post.topic} color="primary" size="small" />
            <Typography variant="body2" color="text.secondary">
              Published by {post.publishedBy} • {post.date}
            </Typography>
          </Box>
          
          <Typography variant="h3" component="h1" gutterBottom sx={{ 
            fontWeight: 'bold',
            color: '#333',
            mb: 3
          }}>
            {post.title}
          </Typography>
          
          <Typography variant="body1" sx={{ 
            lineHeight: 1.8,
            color: '#555',
            fontSize: '1.1rem',
            textAlign: 'justify'
          }}>
            {post.description}
          </Typography>
          
          <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid #eee' }}>
            <Button 
              variant="outlined" 
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none' }}
            >
              ← Back to Blog
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default BlogPostDetail;
