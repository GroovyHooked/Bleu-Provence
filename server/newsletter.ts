import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Newsletter subscription endpoint
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email, phone, firstName, lastName } = req.body;

    // Validate required fields
    if (!email) {
      return res.status(400).json({ error: 'Email address is required' });
    }

    // Prepare data for Constant Contact API
    const contactData: any = {
      email_address: {
        address: email,
        permission_to_send: "implicit"
      },
      create_source: "Contact",
      list_memberships: [process.env.CONSTANT_CONTACT_LIST_ID] // You'll need to set this environment variable
    };

    // Add optional fields if provided
    if (firstName) contactData.first_name = firstName;
    if (lastName) contactData.last_name = lastName;
    if (phone) {
      contactData.phone_numbers = [{
        phone_number: phone,
        kind: "home"
      }];
    }

    // Make request to Constant Contact API
    const response = await fetch('https://api.cc.email/v3/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.CONSTANT_CONTACT_ACCESS_TOKEN}`
      },
      body: JSON.stringify(contactData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Constant Contact API error:', errorData);
      return res.status(response.status).json({ 
        error: 'Failed to subscribe to newsletter',
        details: errorData 
      });
    }

    const result = await response.json();
    console.log('Successfully subscribed:', result);

    res.status(200).json({ 
      message: 'Successfully subscribed to newsletter!',
      contactId: result.contact_id 
    });

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Newsletter API is running' });
});

app.listen(port, () => {
  console.log(`Newsletter server running on port ${port}`);
});