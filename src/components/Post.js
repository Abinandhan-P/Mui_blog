import { Button, Card, CardActions, CardContent, Typography, Box } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Post = () => {
  const navigate = useNavigate();
  
  return (
    <Box sx={{ 
      backgroundColor: '#f4f4f4', 
      padding: '20px'
    }}>
      <Box sx={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '20px',
        marginBottom: '20px'
      }}>
        {/* Blog Card 1 */}
        <Card sx={{
          maxWidth: 400,
          margin: '0 auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          borderRadius: '8px',
          transition: 'transform 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          }
        }}>
          <Box
            component="img"
            sx={{
              height: 200,
              width: '100%',
              objectFit: 'cover',
            }}
            src="https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp"
            alt="Blog post"
          />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              Title of the post
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </Typography>
          </CardContent>
          <CardActions sx={{ padding: '0 16px 16px 16px' }}>
            <Button 
              size="small" 
              variant='contained' 
              color='primary'
              onClick={() => navigate('/post/1')}
            >
              Read More
            </Button>
          </CardActions>
        </Card>

        {/* Blog Card 2 */}
        <Card sx={{
          maxWidth: 400,
          margin: '0 auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          borderRadius: '8px',
          transition: 'transform 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          }
        }}>
          <Box
            component="img"
            sx={{
              height: 200,
              width: '100%',
              objectFit: 'cover',
            }}
            src="https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp"
            alt="Blog post"
          />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              Another Blog Post
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Another description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </Typography>
          </CardContent>
          <CardActions sx={{ padding: '0 16px 16px 16px' }}>
            <Button 
              size="small" 
              variant='contained' 
              color='primary'
              onClick={() => navigate('/post/2')}
            >
              Read More
            </Button>
          </CardActions>
        </Card>
      </Box>

      <Box sx={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '20px'
      }}>
        {/* Blog Card 3 */}
        <Card sx={{
          maxWidth: 400,
          margin: '0 auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          borderRadius: '8px',
          transition: 'transform 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          }
        }}>
          <Box
            component="img"
            sx={{
              height: 200,
              width: '100%',
              objectFit: 'cover',
            }}
            src="https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp"
            alt="Blog post"
          />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              Third Blog Post
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Third description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </Typography>
          </CardContent>
          <CardActions sx={{ padding: '0 16px 16px 16px' }}>
            <Button 
              size="small" 
              variant='contained' 
              color='primary'
              onClick={() => navigate('/post/3')}
            >
              Read More
            </Button>
          </CardActions>
        </Card>

        {/* Blog Card 4 */}
        <Card sx={{
          maxWidth: 400,
          margin: '0 auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          borderRadius: '8px',
          transition: 'transform 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          }
        }}>
          <Box
            component="img"
            sx={{
              height: 200,
              width: '100%',
              objectFit: 'cover',
            }}
            src="https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp"
            alt="Blog post"
          />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              Fourth Blog Post
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Fourth description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </Typography>
          </CardContent>
          <CardActions sx={{ padding: '0 16px 16px 16px' }}>
            <Button 
              size="small" 
              variant='contained' 
              color='primary'
              onClick={() => navigate('/post/4')}
            >
              Read More
            </Button>
          </CardActions>
        </Card>
      </Box>
    </Box>
  )
}

export default Post
